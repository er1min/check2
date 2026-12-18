const { sequelize, Category, Article } = require('./models');

async function run() {
  await sequelize.sync();

  const allArticles = await Article.findAll();
  console.log('1)', allArticles.map(a => ({ id: a.id, title: a.title })));

  const one = await Article.findByPk(1);
  console.log('2)', one ? { id: one.id, title: one.title } : null);

  const sport = await Article.findAll({
    include: [{
      model: Category,
      where: { name: 'Спорт' },
    }],
  });
  console.log('3)', sport.map(a => ({ id: a.id, title: a.title })));

  const sportCat = await Category.findOne({ where: { name: 'Спорт' } });
  const created = await Article.create({
    title: 'Экстренный репортаж',
    content: 'Подробности уточняются.',
    categoryId: sportCat.id,
  });
  console.log('4)', { id: created.id, title: created.title });

  const categories = await Category.findAll();
  console.log('5)', categories.map(c => ({ id: c.id, name: c.name })));

  await sequelize.close();
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});