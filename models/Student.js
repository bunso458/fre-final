module.exports = (sequelize, DataTypes) => {
    const Department = sequelize.define("Department",{
        id: {
            type: DataTypes.STRING,
            allowNull: false 
        },
        name: {
            type: DataTypes.STRING,
            allowNull: false 
        },
        email: {
            type: DataTypes.STRING,
            allowNull: false
        },
        dob: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        gender: {
            type: DataTypes.STRING,
            allowNull: false 
        },
        phone: {
            type: DataTypes.STRING,
            allowNull: false 
        },
        address: {
            type: DataTypes.STRING,
            allowNull: false
        }
    })

Department.associate = (models) => {
    Department.hasMany(models.member, {
        onDelete: "cascade"
    })
}

return Department
}