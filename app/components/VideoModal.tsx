import type { Course, Lesson } from '@/app/data/courses';

type Props = {
  course: Course;
  lesson: Lesson;
};

export default function VideoModal({ course, lesson }: Props) {
  return (
    <>
      <button className="close" data-close aria-label="Закрыть">
        ×
      </button>
      <h3>{lesson.title}</h3>
      <p className="muted">
        {course.age} · {lesson.duration}
      </p>
      <div className="video-frame">
        <div>
          <div className="play">▶</div>
          <p>Здесь будет видеоурок</p>
          <small>В продакшене — &lt;video&gt; с подписанным URL</small>
        </div>
      </div>
      <button className="btn btn-primary btn-block" data-close>
        Понятно
      </button>
    </>
  );
}
