export async function up(queryInterface, Sequelize) {
  await queryInterface.createTable("Persons", {
    id: {
      type: Sequelize.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    full_name: {
      type: Sequelize.STRING,
      allowNull: false,
    },
    military_number: {
      type: Sequelize.STRING,
    },
    unit_number: {
      type: Sequelize.STRING,
    },
    gender: {
      type: Sequelize.ENUM("M", "F"),
      allowNull: false,
    },
    rank: {
      type: Sequelize.STRING,
    },
    type: {
      type: Sequelize.ENUM("military", "civil"),
      allowNull: false,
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
  await queryInterface.dropTable("Persons");
}