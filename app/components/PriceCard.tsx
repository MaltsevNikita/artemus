import type { Course } from '@/app/data/courses';
import { formatPrice } from '@/app/lib/format';

type Props = {
  course: Course;
  bought: boolean;
  onBuy: () => void;
  onWatchFree: () => void;
};

export default function PriceCard({ course, bought, onBuy, onWatchFree }: Props) {
  return (
    <div className="price-card">
      <div className="label">Полный курс</div>
      <div className="price">
        {formatPrice(course.price)} ₽ <s>{formatPrice(course.oldPrice)} ₽</s>
      </div>
      <span className="save">Выгода {formatPrice(course.oldPrice - course.price)} ₽</span>
      <ul className="feat">
        <li>{course.lessons.length} видеоуроков</li>
        <li>Пробный урок — бесплатно</li>
        <li>Доступ навсегда</li>
        <li>Чек и доступ на e-mail</li>
        <li>Задания для домашних тренировок</li>
      </ul>
      {bought ? (
        <button className="btn btn-primary" disabled>
          Курс уже куплен ✓
        </button>
      ) : (
        <>
          <button className="btn btn-primary" onClick={onBuy}>
            Оплатить курс
          </button>{' '}
          <button className="btn btn-ghost" onClick={onWatchFree}>
            Смотреть пробный урок
          </button>
        </>
      )}
      <p className="note">Оплата картой · Безопасно · Возврат в течение 14 дней</p>
    </div>
  );
}
