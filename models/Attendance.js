module.exports = (sequelize, DataTypes) => {
    const Attendance = sequelize.define("Attendance",{
        attendance_date: {
            type: DataTypes.STRING,
            allowNull: false
        },
        status: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        remarks: {
            type: DataTypes.STRING,
            allowNull: false
        }
    })

Attendance.associate = (models) => {
    Attendance.hasMany(models.member, {
        onDelete: "cascade"
    })
}

return Attendance
}