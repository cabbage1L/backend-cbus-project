import xlsx from "xlsx";

/**
 * เก็บ preview ชั่วคราว 
 * importId -> { preview, errors, createdAt }
 */
const tempImports = new Map();

function genImportId() {
  return "imp_" + Math.random().toString(16).slice(2, 7);
}
function genId5() {
  return String(Math.floor(Math.random() * 100000)).padStart(5, "0");
}

function parseSheetName(sheetName) {
  const m = sheetName.match(/(\d+)\s*-\s*(\d+)/); // เช่น 5-309
  if (!m) return null;
  const building = Number(m[1]);
  const roomStr = String(m[2]);     // "309"
  const floor = Number(roomStr[0]); // 3
  const room = Number(roomStr);     // 309
  return { building, floor, room };
}

function normalizeDay(code) {
  const map = { M:"MON", T:"TUE", W:"WED", H:"THU", F:"FRI", S:"SAT", U:"SUN" };
  const k = String(code || "").trim().toUpperCase();
  return map[k] || null;
}

function findHeaderRow(aoa) {
  for (let r = 0; r < aoa.length; r++) {
    const v = String(aoa[r]?.[0] ?? "").trim();
    if (v.includes("วัน/เวลา")) return r;
  }
  return -1;
}

function findTimeColumns(headerRow) {
  const cols = [];
  for (let c = 0; c < headerRow.length; c++) {
    const raw = String(headerRow[c] ?? "").trim();
    const first = raw.split("\n")[0].trim();
    const m = first.match(/^(\d{4})\s*-\s*(\d{4})$/);
    if (m) cols.push({ colIndex: c, start: m[1], end: m[2] });
  }
  return cols;
}

function parseDayCode(cellA) {
  const s = String(cellA ?? "").trim();
  if (!s) return null;
  const parts = s.split("\n").map(x => x.trim()).filter(Boolean);
  return parts.length ? parts[parts.length - 1].toUpperCase() : null;
}

function normalizeCourse(v) {
  const s = String(v ?? "").replace(/\s+/g, " ").trim();
  return s || null;
}

function parseWorkbook(buffer) {
  const wb = xlsx.read(buffer, { type: "buffer" });

  const preview = [];
  const errors = [];

  for (const sheetName of wb.SheetNames) {
    const info = parseSheetName(sheetName);
    if (!info) continue;

    const sheet = wb.Sheets[sheetName];
    const aoa = xlsx.utils.sheet_to_json(sheet, { header: 1, raw: false, defval: "" });

    const headerRowIndex = findHeaderRow(aoa);
    if (headerRowIndex === -1) continue;

    const timeCols = findTimeColumns(aoa[headerRowIndex]);
    if (!timeCols.length) continue;

    for (let r = headerRowIndex + 1; r < aoa.length; r++) {
      const a = String(aoa[r]?.[0] ?? "").trim();
      if (!a) continue;
      if (a.includes("วัน/เวลา") || a.includes("ตารางเรียนประจำภาค")) break;

      const day = normalizeDay(parseDayCode(a));
      if (!day) continue;

      for (const t of timeCols) {
        const course = normalizeCourse(aoa[r]?.[t.colIndex] ?? "");
        if (!course) continue;

        // validate time
        if (!/^\d{4}$/.test(t.start) || !/^\d{4}$/.test(t.end)) {
          errors.push({ sheet: sheetName, row: r + 1, message: "Invalid time format" });
          continue;
        }

        preview.push({
          id: genId5(),
          Sheet: sheetName,
          Building: info.building,
          Floor: info.floor,
          Room: info.room,
          Day: day,
          Start: t.start,
          End: t.end,
          Course: course,
        });
      }
    }
  }

  return { preview, errors };
}

export async function previewImportTimetables(req, res) {
  try {
    if (!req.file?.buffer) {
      return res.status(400).json({ ok: false, message: "file is required" });
    }

    const { preview, errors } = parseWorkbook(req.file.buffer);
    const importId = genImportId();

    tempImports.set(importId, { preview, errors, createdAt: Date.now() });

    return res.json({
      ok: true,
      importId,
      summary: { validCount: preview.length, invalidCount: errors.length },
      preview: preview.slice(0, 200), // ส่งแค่ตัวอย่างกัน payload ใหญ่
      errors,
    });
  } catch (err) {
    return res.status(500).json({ ok: false, message: err.message || "Server error" });
  }
}

export async function commitImportTimetables(req, res) {
  try {
    const { importId, mode = "upsert" } = req.body || {};
    if (!importId) return res.status(400).json({ ok: false, message: "importId is required" });

    const pack = tempImports.get(importId);
    if (!pack) return res.status(404).json({ ok: false, message: "importId not found/expired" });

    if (pack.errors?.length) {
      return res.status(400).json({ ok: false, message: "Fix errors before commit", errors: pack.errors });
    }

    const items = pack.preview;

    // TODO: บันทึกลง DB (Postgres) แบบ upsert
    // const result = await timetableService.upsertMany(items);

    tempImports.delete(importId);
    return res.json({ ok: true, imported: items.length, mode });
  } catch (err) {
    return res.status(500).json({ ok: false, message: err.message || "Server error" });
  }
}
