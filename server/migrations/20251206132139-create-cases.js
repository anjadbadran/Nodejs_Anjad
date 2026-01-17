export async function up(queryInterface, Sequelize) {
  await queryInterface.createTable("Cases", {
    id: {
      type: Sequelize.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    title: {
      type: Sequelize.STRING,
      allowNull: false,
    },
    description: {
      type: Sequelize.TEXT,
    },
    case_date: {
      type: Sequelize.DATE,
    },
    status: {
      type: Sequelize.ENUM("open", "closed", "pending"),
      defaultValue: "open",
    },
    createdAt: {
      type: Sequelize.DATE,
      defaultValue: Sequelize.literal("NOW()"),
    },
    updatedAt: {
      type: Sequelize.DATE,
      defaultValue: Sequelize.literal("NOW()"),
    },
  });
}

export async function down(queryInterface) {
  await queryInterface.dropTable("Cases");
}