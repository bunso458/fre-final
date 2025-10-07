module.exports = (sequelize, DataTypes) => {
    const Department = sequelize.define("Department",{
        desc: {
            type: DataTypes.STRING,
            allowNull: false
        },
        name: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        head_of_department: {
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