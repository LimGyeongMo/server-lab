import { DataTypes, Model, Sequelize } from "sequelize";

export interface IUser extends Model {
    id?: number;
    name: string;
    email: string;
    age: number;
    createdAt?: Date;
    updatedAt?: Date;
}

export const initializeUserModel = (sequelize: Sequelize) => {
    return sequelize.define<IUser>(
        "User",
        {
            id: {
                type: DataTypes.INTEGER,
                autoIncrement: true,
                primaryKey: true,
            },
            name: {
                type: DataTypes.STRING,
                allowNull: false,
            },
            email: {
                type: DataTypes.STRING,
                allowNull: false,
                unique: true,
            },
            age: {
                type: DataTypes.INTEGER,
                allowNull: false,
            },
            createdAt: {
                type: DataTypes.DATE,
                defaultValue: DataTypes.NOW,
            },
        },
        {
            tableName: "users",
            timestamps: true,
        },
    );
};
