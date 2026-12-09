// models/usersModels.js
module.exports = (sequelize, DataTypes) => {
  const User = sequelize.define('User', {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
      allowNull: false
    },
    username: {
      type: DataTypes.STRING,
      unique: true,
      allowNull: false,
    },
    email: {
      type: DataTypes.STRING,
      unique: true,
      allowNull: false,
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    role: {
      type: DataTypes.ENUM(
        'user', 
        'admin', 
        'superadmin',
        'seller', // New seller role
        'pending_seller' // For approval workflow
      ),
      allowNull: false,
      defaultValue: 'user',
    },
    profilePicUrl: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: function() {
        return `${process.env.BASE_URL}/generated-avatars/generated-${this.id}.png`;
      }
    },
    resetPasswordToken: {
      type: DataTypes.STRING,
      allowNull: true
    },
    resetPasswordExpires: {
      type: DataTypes.DATE,
      allowNull: true
    },
    businessName: {
      type: DataTypes.STRING,
      allowNull: true, // Only required for sellers
    },
    taxId: {
      type: DataTypes.STRING,
      allowNull: true, // Only required for sellers
    },
    sellerApproved: {
      type: DataTypes.BOOLEAN,
      defaultValue: false, // Sellers need admin approval
    }
  }, {
    timestamps: true,
    freezeTableName: true,
    tableName: 'Users',
    defaultScope: {
      attributes: { exclude: ['password'] },
    },
  });

  // Helper methods
  User.prototype.isSeller = function() {
    return ['seller', 'pending_seller'].includes(this.role);
  };

  User.prototype.isApprovedSeller = function() {
    return this.role === 'seller' && this.sellerApproved;
  };

  return User;
};