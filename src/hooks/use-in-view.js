import { useEffect, useRef, useState } from 'react';

/** IntersectionObserver를 지원하지 않는 환경이면 처음부터 보이게 한다. */
function getInitialInView() {
  return typeof window !== 'undefined' && !('IntersectionObserver' in window);
}

/**
 * 요소가 화면에 한 번이라도 들어왔는지 알려주는 훅
 * @param {number} threshold - 요소가 몇 % 보일 때 감지할지 (0~1) [Optional, 기본값: 0.15]
 * @returns {[object, boolean]} [감시할 요소에 연결할 ref, 화면 진입 여부]
 *
 * Example usage:
 * const [ref, isInView] = useInView();
 */
function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [isInView, setIsInView] = useState(getInitialInView);

  useEffect(() => {
    const node = ref.current;

    if (!node || isInView) {
      return undefined;
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsInView(true);
        observer.disconnect();
      }
    }, { threshold });

    observer.observe(node);

    return () => observer.disconnect();
  }, [isInView, threshold]);

  return [ref, isInView];
}

export default useInView;
