"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.runWithTransaction = runWithTransaction;
async function runWithTransaction(dataSource, task) {
    const queryRunner = dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();
    try {
        const result = await task(queryRunner);
        await queryRunner.commitTransaction();
        return result;
    }
    catch (err) {
        await queryRunner.rollbackTransaction();
        throw err;
    }
    finally {
        await queryRunner.release();
    }
}
//# sourceMappingURL=transaction.util.js.map