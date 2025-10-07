module.exports = (sequelize, DataTypes) => {
    const Department = sequelize.define("Department",{
        id: {
            type: DataTypes.STRING,
            allowNull: false 
        },
        description: {
            type: DataTypes.STRING,
            allowNull: false 
        },
        credits: {
            type: DataTypes.STRING,
            allowNull: false
        },
        department_id: {
            type: DataTypes.STRING,
            allowNull: false
        },
        teacher_id: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        semester: {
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