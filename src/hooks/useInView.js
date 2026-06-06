import { useEffect, useRef, useState } from 'react';

/**
 * 요소가 뷰포트에 들어오면 inView=true 를 반환하는 커스텀 훅.
 * IntersectionObserver를 사용하므로 외부 애니메이션 라이브러리가 필요 없습니다.
 * 한 번 보이면 관찰을 멈춰(once) 다시 스크롤해도 깜빡이지 않습니다.
 *
 * @returns [ref, inView]
 */
export function useInView({ threshold = 0.15, rootMargin = '0px 0px -10% 0px', once = true } = {}) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // prefers-reduced-motion 사용자는 즉시 표시 (애니메이션 생략)
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          if (once) observer.unobserve(entry.target);
        } else if (!once) {
          setInView(false);
        }
      },
      { threshold, rootMargin },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold, rootMargin, once]);

  return [ref, inView];
}
