import { useEffect, useState } from 'react';

/**
 * 현재 화면에 보이는 섹션의 id를 추적합니다 (네비 활성 하이라이트용).
 * 기존 Vanilla main.js의 IntersectionObserver 로직을 React 훅으로 옮긴 것입니다.
 *
 * @param {string[]} ids 관찰할 섹션 id 배열
 * @returns 현재 활성 섹션 id
 */
export function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0] ?? '');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-88px 0px -60% 0px', threshold: 0 },
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [ids]);

  return active;
}
