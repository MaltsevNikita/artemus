import type { Lesson } from '@/app/data/courses';

type Props = {
  lessons: Lesson[];
  bought: boolean;
  onLessonClick: (lesson: Lesson) => void;
};

export default function LessonList({ lessons, bought, onLessonClick }: Props) {
  return (
    <div className="lessons">
      {lessons.map((lesson, index) => {
        const open = Boolean(lesson.free) || bought;
        const meta = lesson.free
          ? 'Пробный урок — бесплатно'
          : bought
            ? 'Доступ открыт'
            : 'Доступ после оплаты курса';

        return (
          <button
            key={lesson.id}
            type="button"
            className={`lesson ${open ? 'open' : 'locked'}`}
            data-lesson={lesson.id}
            onClick={() => onLessonClick(lesson)}
          >
            <span className="num">{index + 1}</span>
            <span className="info">
              <span className="name">{lesson.title}</span>
              <span className="meta">
                {lesson.duration} · {meta}
              </span>
            </span>
            <span className="state" aria-hidden="true">
              {open ? '▶' : '🔒'}
            </span>
          </button>
        );
      })}
    </div>
  );
}
