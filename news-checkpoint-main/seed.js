const { sequelize, Category, Article } = require('./models');

async function seed() {
  await sequelize.sync({ force: true });

  const categories = await Category.bulkCreate([
    { name: 'Спорт' },
    { name: 'Технологии' },
    { name: 'Культура' },
    { name: 'Политика' },
  ]);

  await Article.bulkCreate([
    { title: 'Победа в финале', content: 'Наша команда выиграла матч со счётом 3:1.', categoryId: categories[0].id },
    { title: 'Новый стадион', content: 'Открытие состоится в следующем месяце.', categoryId: categories[0].id },
    { title: 'Релиз Node.js 22', content: 'В новой версии ускорена работа с потоками.', categoryId: categories[1].id },
    { title: 'Премьера фильма', content: 'Режиссёр представил картину на фестивале.', categoryId: categories[2].id },
    { title: 'Выборы в парламент', content: 'Подведены предварительные итоги голосования.', categoryId: categories[3].id },
  ]);

  console.log('seed done');
  await sequelize.close();
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});