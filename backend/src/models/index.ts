import User from './User';
import Meeting from './Meeting';
import Goal from './Goal';

// Associações
User.hasMany(Meeting, { foreignKey: 'responsibleId', as: 'meetings' });
Meeting.belongsTo(User, { foreignKey: 'responsibleId', as: 'responsible' });

User.hasMany(Goal, { foreignKey: 'sellerId', as: 'goals' });
Goal.belongsTo(User, { foreignKey: 'sellerId', as: 'seller' });

export { User, Meeting, Goal };
