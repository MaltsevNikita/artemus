'use client';

import { useCallback, useState } from 'react';
import { COURSES, GROUP_KEYS, type GroupKey, type Lesson } from '@/app/data/courses';
import { usePurchases } from '@/app/lib/purchases';
import LessonList from './LessonList';
import Modal from './Modal';
import PayModal from './PayModal';
import PriceCard from './PriceCard';
import SuccessModal from './SuccessModal';
import VideoModal from './VideoModal';

type ModalState =
  | { kind: 'video'; group: GroupKey; lesson: Lesson }
  | { kind: 'pay'; group: GroupKey }
  | { kind: 'success'; group: GroupKey };

export default function CourseSection() {
  const [group, setGroup] = useState<GroupKey>('g45');
  const [modal, setModal] = useState<ModalState | null>(null);
  const { purchases, buy } = usePurchases();

  const course = COURSES[group];
  const bought = Boolean(purchases[group]);
  const freeLesson = course.lessons.find((lesson) => lesson.free);

  const closeModal = useCallback(() => setModal(null), []);

  const selectGroup = (next: GroupKey) => {
    setGroup(next);
    document.getElementById('courses')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const openVideo = (lesson: Lesson) => setModal({ kind: 'video', group, lesson });
  const openPay = () => setModal({ kind: 'pay', group });

  const handleLessonClick = (lesson: Lesson) => {
    if (lesson.free || bought) openVideo(lesson);
    else openPay();
  };

  const handlePaid = (paidGroup: GroupKey) => {
    buy(paidGroup);
    setModal({ kind: 'success', group: paidGroup });
  };

  return (
    <section className="container" id="courses">
      <h2 className="section-title">Выберите возрастную группу</h2>
      <p className="section-sub">Программа и подача отличаются — у каждого возраста свои задачи</p>

      <div className="tabs" id="tabs">
        {GROUP_KEYS.map((key) => (
          <button
            key={key}
            type="button"
            className={`tab${group === key ? ' active' : ''}`}
            data-group={key}
            onClick={() => selectGroup(key)}
          >
            {COURSES[key].age}
            <small>{COURSES[key].title}</small>
          </button>
        ))}
      </div>

      <div id="content">
        <div className="group-head">
          <span className="badge">{course.age}</span>
          <h2>{course.title}</h2>
          <p className="lead">{course.lead}</p>
        </div>

        <div className="cols">
          <div>
            <div className="block">
              <h3>Знакомо?</h3>
              <ul className="pains">
                {course.pains.map((pain) => (
                  <li key={pain}>{pain}</li>
                ))}
              </ul>
            </div>

            <div className="block">
              <h3>Что даёт курс</h3>
              <ul className="solves">
                {course.solves.map((solve) => (
                  <li key={solve}>{solve}</li>
                ))}
              </ul>
            </div>

            <div className="block">
              <h3>
                Программа курса <span className="muted">· {course.lessons.length} уроков</span>
              </h3>
              <LessonList
                lessons={course.lessons}
                bought={bought}
                onLessonClick={handleLessonClick}
              />
            </div>
          </div>

          <aside className="aside">
            <PriceCard
              course={course}
              bought={bought}
              onBuy={openPay}
              onWatchFree={() => {
                if (freeLesson) openVideo(freeLesson);
              }}
            />
          </aside>
        </div>
      </div>

      <Modal open={modal !== null} onClose={closeModal}>
        {modal?.kind === 'video' && (
          <VideoModal course={COURSES[modal.group]} lesson={modal.lesson} />
        )}
        {modal?.kind === 'pay' && (
          <PayModal course={COURSES[modal.group]} onSuccess={() => handlePaid(modal.group)} />
        )}
        {modal?.kind === 'success' && <SuccessModal course={COURSES[modal.group]} />}
      </Modal>
    </section>
  );
}
