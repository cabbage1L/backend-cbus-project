import createUserTable from "./createUserTable.js";


const initDB = async () => {
    await createUserTable();
}

export default initDB;