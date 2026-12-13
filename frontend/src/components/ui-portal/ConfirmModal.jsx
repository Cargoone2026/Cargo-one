import React, { useEffect } from "react";
import { Button } from "@/components/ui-portal/Button";

export function ConfirmModal({ title, body, confirmLabel, cancelLabel, busy, onConfirm, onCancel, testId }) {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onCancel();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onCancel]);
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 sm:items-center" role="dialog" aria-modal="true" data-testid={testId}>
      <div className="w-full bg-white p-5 sm:max-w-[420px] sm:rounded-[20px]">
        {title ? <h2 className="text-[18px] font-bold text-[#111111]">{title}</h2> : null}
        <p className="mt-1 text-[14px] text-[#374151]" data-testid={`${testId}-body`}>{body}</p>
        <div className="mt-4 flex gap-2">
          <Button title={cancelLabel} variant="ghost" fullWidth={false} onClick={onCancel} testID={`${testId}-cancel`} />
          <Button title={confirmLabel} variant="primary" loading={busy} onClick={onConfirm} testID={`${testId}-confirm`} />
        </div>
      </div>
    </div>
  );
}
