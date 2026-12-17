export default function Hero() {
  return (
    <section className="hero">
      <div className="container">
        <h1>
          Футбольные видеоуроки для детей <span>4–9 лет</span>
          <br />
          от тренера клуба «Артемус»
        </h1>
        <p>
          Домашние тренировки, которые ребёнок ждёт. Короткие уроки, игровые задания и понятная
          техника — без спортзала и давления.
        </p>
        <div className="hero-points">
          <span>⚡ Уроки по 12–20 минут</span>
          <span>🎯 Пробный урок бесплатно</span>
          <span>♾️ Доступ навсегда</span>
          <span>💳 Оплата картой</span>
        </div>
        <a className="btn btn-primary" href="#courses">
          Выбрать возраст ребёнка
        </a>
      </div>
    </section>
  );
}
