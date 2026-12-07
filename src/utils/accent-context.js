import { createContext } from 'react';

/**
 * 포인트 컬러 상태를 공유하는 Context
 * - accentKey: 현재 포인트 컬러 key
 * - setAccentKey: 포인트 컬러 변경 함수
 */
const AccentContext = createContext(null);

export default AccentContext;
