'use client';

import { useEffect, useRef } from 'react';

/**
 * 광고 자리.
 *
 * 2026-12-04: 승인 전에는 화면에 아무 것도 그리지 않는다. 이전 구현은
 * Adsterra iframe과 "Advertisement" 라벨을 항상 노출해 300×250 흰 박스가
 * 남았고, 이는 미완성 사이트로 보이는 요인이었다.
 *
 * 승인 후: 애드센스 콘솔에서 광고 단위를 만들고
 *   NEXT_PUBLIC_ADSENSE_SLOT_HOME 또는 NEXT_PUBLIC_ADSENSE_SLOT_TOOL 에
 * data-ad-slot 값을 넣으면 같은 자리에 반응형 단위가 렌더된다.
 * 값이 없으면 컴포넌트는 null을 반환한다.
 */
type Props = {
  placement?: string;
  className?: string;
};

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

export default function AdSlot({ placement = 'inline', className = '' }: Props) {
  const isTool = placement.startsWith('tool');
  const slot =
    (isTool ? process.env.NEXT_PUBLIC_ADSENSE_SLOT_TOOL : process.env.NEXT_PUBLIC_ADSENSE_SLOT_HOME) ||
    process.env.NEXT_PUBLIC_ADSENSE_SLOT_HOME ||
    '';
  const client = process.env.NEXT_PUBLIC_ADSENSE_CLIENT || 'ca-pub-4490818204529253';
  const pushed = useRef(false);

  useEffect(() => {
    if (!slot || pushed.current) return;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
      pushed.current = true;
    } catch {
      /* 광고 스크립트가 차단된 경우 조용히 넘어간다 */
    }
  }, [slot]);

  if (!slot) return null;

  return (
    <aside
      className={className || 'ad-slot'}
      aria-label="광고"
      data-placement={placement}
      style={{ maxWidth: 760, margin: '28px auto', minHeight: 250 }}
    >
      <ins
        className="adsbygoogle"
        style={{ display: 'block', minHeight: 250 }}
        data-ad-client={client}
        data-ad-slot={slot}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </aside>
  );
}
