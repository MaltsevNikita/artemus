const steps = [
  {
    title: '1. Выбираете возраст',
    text: 'Программа собрана под задачи и внимание ребёнка конкретного возраста.',
  },
  {
    title: '2. Смотрите пробный урок',
    text: 'Первый урок открыт бесплатно — оцените подачу и качество.',
  },
  {
    title: '3. Открываете весь курс',
    text: 'Оплата картой — и все уроки доступны навсегда в личном кабинете.',
  },
];

export default function HowItWorks() {
  return (
    <section className="container" id="how">
      <h2 className="section-title">Как это работает</h2>
      <p className="section-sub">Три шага — и ребёнок тренируется дома</p>
      <div className="how-grid">
        {steps.map((step) => (
          <div className="block" key={step.title}>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
