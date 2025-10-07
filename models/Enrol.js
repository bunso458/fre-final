module.exports = (sequelize, DataTypes) => {
    const Enrol = sequelize.define("Enrol",{
        desc: {
            type: DataTypes.STRING,
            allowNull: false
        },
        name: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        head_of_Enrol: {
            type: DataTypes.STRING,
            allowNull: false
        }
    })

Enrol.associate = (models) => {
    Enrol.hasMany(models.member, {
        onDelete: "cascade"
    })
}

return Enrol
}