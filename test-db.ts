import { sequelize, User } from "./config/database";

async function testDatabase() {
    try {
        await sequelize.authenticate();
        console.log("SQLite connected.");

        await sequelize.sync({ force: true });
        console.log("Users table recreated.");

        const user1 = await User.create({
            name: "Hong Gil Dong",
            email: "hong@example.com",
            age: 25,
        });
        console.log("Created user:", user1.toJSON());

        const user2 = await User.create({
            name: "Kim Cheol Su",
            email: "kim@example.com",
            age: 30,
        });
        console.log("Created user:", user2.toJSON());

        const users = await User.findAll();
        console.log(
            "All users:",
            users.map((user) => user.toJSON()),
        );

        const firstUser = await User.findByPk(1);
        console.log("User 1:", firstUser?.toJSON());

        if (firstUser) {
            await firstUser.update({ age: 26 });
            console.log("Updated user:", firstUser.toJSON());
        }

        await user2.destroy();
        console.log("Deleted second user.");

        const finalUsers = await User.findAll();
        console.log(
            "Remaining users:",
            finalUsers.map((user) => user.toJSON()),
        );
    } catch (error) {
        console.error("Database test failed:", error);
    } finally {
        await sequelize.close();
    }
}

testDatabase();
