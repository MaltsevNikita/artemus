'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import type { Course } from '@/app/data/courses';
import { formatPrice } from '@/app/lib/format';

type Props = {
  course: Course;
  onSuccess: () => void;
};

export default function PayModal({ course, onSuccess }: Props) {
  const [processing, setProcessing] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setProcessing(true);
    // Прототип: имитируем обработку платежа
    timer.current = setTimeout(onSuccess, 1400);
  };

  return (
    <>
      <button className="close" data-close aria-label="Закрыть">
        ×
      </button>
      <h3>Оплата курса</h3>
      <p className="muted">
        {course.age} · «{course.title}» · доступ навсегда
      </p>
      <form noValidate onSubmit={handleSubmit}>
        <label>
          Ваше имя
          <input name="name" required placeholder="Как вас зовут" autoComplete="name" />
        </label>
        <label>
          E-mail для чека и доступа
          <input
            name="email"
            type="email"
            required
            placeholder="mail@example.com"
            autoComplete="email"
            inputMode="email"
          />
        </label>
        <label>
          Телефон
          <input
            name="phone"
            required
            placeholder="+7 999 000-00-00"
            autoComplete="tel"
            inputMode="tel"
          />
        </label>
        <div className="card-row">
          <label>
            Номер карты
            <input
              name="card"
              required
              inputMode="numeric"
              placeholder="0000 0000 0000 0000"
              maxLength={19}
              autoComplete="cc-number"
            />
          </label>
          <label>
            MM/YY
            <input
              name="exp"
              required
              placeholder="12/28"
              maxLength={5}
              autoComplete="cc-exp"
              inputMode="numeric"
            />
          </label>
          <label>
            CVC
            <input
              name="cvc"
              required
              placeholder="123"
              maxLength={4}
              autoComplete="cc-csc"
              inputMode="numeric"
            />
          </label>
        </div>
        <button
          className="btn btn-primary btn-block pay-submit"
          type="submit"
          disabled={processing}
        >
          {processing ? 'Обрабатываем платёж…' : `Оплатить ${formatPrice(course.price)} ₽`}
        </button>
        <p className="note">Прототип: реальная оплата не проводится.</p>
      </form>
    </>
  );
}
