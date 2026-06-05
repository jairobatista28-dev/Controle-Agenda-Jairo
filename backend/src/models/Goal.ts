import { DataTypes, Model } from 'sequelize';
import sequelize from '../config/database';

class Goal extends Model {
  public id!: number;
  public sellerId!: number;
  public weeklyGoal!: number;
  public monthlyGoal!: number;
  public week!: number;
  public month!: number;
  public year!: number;
  public createdAt!: Date;
  public updatedAt!: Date;
}

Goal.init(
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    sellerId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'users',
        key: 'id',
      },
    },
    weeklyGoal: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },
    monthlyGoal: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },
    week: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    month: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    year: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
  },
  {
    sequelize,
    modelName: 'Goal',
    tableName: 'goals',
  }
);

export default Goal;
