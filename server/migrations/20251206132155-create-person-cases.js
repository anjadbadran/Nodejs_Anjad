export async function up(queryInterface, Sequelize) {
  await queryInterface.createTable("PersonCases", {
    id: {
      type: Sequelize.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
   person_id: {
   type: Sequelize.INTEGER,
   allowNull: false,
   references: {
    model: "Persons",
    key: "id",
  },
  
      onDelete: "CASCADE",
    },
    case_id: {
      type: Sequelize.INTEGER,
      allowNull: false,
      references: {
        model: "Cases",
        key: "id",
      },
      onDelete: "CASCADE",
    },
    role_in_case: {
      type: Sequelize.STRING,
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
  await queryInterface.dropTable("PersonCases");
}