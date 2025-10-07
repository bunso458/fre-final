module.exports = (sequelize, DataTypes) => {
    const Teachers = sequelize.define("Teachers",{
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
        phone: {
            type: DataTypes.STRING,
            allowNull: false
        },
        office: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        department_id: {
            type: DataTypes.STRING,
            allowNull: false
        }
    })

Teachers.associate = (models) => {
    Teachers.hasMany(models.member, {
        onDelete: "cascade"
    })
}

return Teachers
}