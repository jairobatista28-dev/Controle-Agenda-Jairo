import { DataTypes, Model } from 'sequelize';
import sequelize from '../config/database';

class Meeting extends Model {
  public id!: number;
  public date!: Date;
  public dayOfWeek!: string;
  public course!: string;
  public institution!: string;
  public city!: string;
  public responsibleId!: number;
  public time!: string;
  public type!: 'Presencial' | 'Online' | 'Híbrida';
  public status!: 'Agendada' | 'Realizada' | 'Cancelada' | 'Reagendada';
  public observations?: string;
  public createdAt!: Date;
  public updatedAt!: Date;
}

Meeting.init(
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    date: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },
    dayOfWeek: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    course: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    institution: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    city: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    responsibleId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'users',
        key: 'id',
      },
    },
    time: {
      type: DataTypes.TIME,
      allowNull: false,
    },
    type: {
      type: DataTypes.ENUM('Presencial', 'Online', 'Híbrida'),
      allowNull: false,
    },
    status: {
      type: DataTypes.ENUM('Agendada', 'Realizada', 'Cancelada', 'Reagendada'),
      defaultValue: 'Agendada',
    },
    observations: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
  },
  {
    sequelize,
    modelName: 'Meeting',
    tableName: 'meetings',
    indexes: [
      {
        fields: ['date'],
      },
      {
        fields: ['responsibleId'],
      },
      {
        fields: ['institution'],
      },
    ],
  }
);

export default Meeting;
