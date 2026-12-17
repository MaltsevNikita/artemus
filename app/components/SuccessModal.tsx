import type { Course } from '@/app/data/courses';

type Props = {
  course: Course;
};

export default function SuccessModal({ course }: Props) {
  return (
    <div className="success">
      <div className="ok">✓</div>
      <h3>Оплата прошла</h3>
      <p className="muted">
        Курс «{course.title}» ({course.age}) открыт.
        <br />
        Все уроки доступны в разделе курса. Чек отправлен на e-mail.
      </p>
      <button className="btn btn-primary btn-block" data-close>
        Перейти к урокам
      </button>
    </div>
  );
}
