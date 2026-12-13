"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { gangneungPlaces } from "@/data/gangneung-places";

export default function GangneungDetailUploader() {
  const [index, setIndex] = useState(0);
  const [password, setPassword] = useState("");
  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("첫 번째 경포대 이미지를 붙여넣거나 파일을 선택해 주세요.");
  const [done, setDone] = useState<string[]>([]);
  const fileRef = useRef<HTMLInputElement>(null);
  const current = gangneungPlaces[index];

  function useFile(file?: File) {
    if (!file) return;
    if (!["image/png", "image/jpeg", "image/webp"].includes(file.type)) {
      setMessage("PNG, JPG, WEBP 이미지 파일만 등록할 수 있습니다.");
      return;
    }
    if (file.size > 15 * 1024 * 1024) {
      setMessage("이미지는 15MB 이하로 등록해 주세요.");
      return;
    }
    setImage(file);
    setPreview(URL.createObjectURL(file));
    setMessage(`${current.name} 이미지가 준비됐습니다. 저장을 눌러주세요.`);
  }

  async function saveAndNext() {
    if (!image || !current) return;
    if (!password.trim()) {
      setMessage("관리자 비밀번호를 먼저 입력해 주세요.");
      return;
    }
    setBusy(true);
    setMessage("Supabase에 이미지를 저장하고 있습니다...");
    try {
      const form = new FormData();
      form.append("id", current.id);
      form.append("image", image, image.name || `${current.id}.image`);
      const response = await fetch("/api/admin/gangneung-details", {
        method: "POST",
        headers: { "x-admin-password": password },
        body: form,
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "이미지 저장에 실패했습니다.");
      setDone((old) => old.includes(current.id) ? old : [...old, current.id]);
      setImage(null);
      setPreview("");
      if (fileRef.current) fileRef.current.value = "";
      if (index < gangneungPlaces.length - 1) {
        setIndex(index + 1);
        setMessage(`${current.name} 저장 완료! 다음은 ${gangneungPlaces[index + 1].name}입니다. 이미지를 붙여넣어 주세요.`);
      } else {
        setMessage("강릉 상세페이지 12장 저장이 모두 완료됐습니다!");
      }
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "저장 중 오류가 발생했습니다.");
    } finally {
      setBusy(false);
    }
  }

  function goTo(next: number) {
    if (busy) return;
    setIndex(Math.max(0, Math.min(gangneungPlaces.length - 1, next)));
    setImage(null);
    setPreview("");
    if (fileRef.current) fileRef.current.value = "";
    setMessage(`${gangneungPlaces[next].name} 이미지를 붙여넣거나 파일을 선택해 주세요.`);
  }

  if (!current) return null;

  return (
    <main className="gangneung-admin-page">
      <header className="gangneung-admin-header">
        <Link href="/places/gangneung">← 강릉 포스터로 돌아가기</Link>
        <span>TRAVEL YEOJIDO · CONTENT MANAGER</span>
      </header>
      <section className="gangneung-admin-card">
        <p className="gangneung-admin-kicker">GANGNEUNG · DETAIL IMAGE UPLOAD</p>
        <h1>강릉 상세페이지 이미지 등록</h1>
        <p className="gangneung-admin-description">이미지를 한 장씩 붙여넣거나 파일로 선택하세요. 저장하면 Supabase에 등록되고 다음 관광지 입력창으로 자동 이동합니다.</p>
        <label className="gangneung-admin-password">
          <span>관리자 비밀번호</span>
          <input type="password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="관리자 비밀번호 입력" autoComplete="current-password" />
        </label>
        <div className="gangneung-admin-progress">
          <strong>{String(index + 1).padStart(2, "0")} / 12</strong>
          <span>{done.length}장 저장 완료</span>
        </div>
        <div className="gangneung-admin-progress-track"><span style={{ width: `${(done.length / 12) * 100}%` }} /></div>
        <div className="gangneung-admin-place">
          <span>{current.id}번 관광지</span>
          <h2>{current.name}</h2>
          <p>{current.english}</p>
        </div>
        <div
          className={`gangneung-paste-zone${preview ? " has-preview" : ""}`}
          tabIndex={0}
          role="button"
          aria-label={`${current.name} 이미지 붙여넣기 영역`}
          onPaste={(event) => {
            const item = Array.from(event.clipboardData.items).find((entry) => entry.type.startsWith("image/"));
            if (item) {
              event.preventDefault();
              useFile(item.getAsFile() ?? undefined);
            }
          }}
          onDragOver={(event) => event.preventDefault()}
          onDrop={(event) => {
            event.preventDefault();
            useFile(event.dataTransfer.files[0]);
          }}
        >
          {preview ? (
            <img src={preview} alt={`${current.name} 미리보기`} />
          ) : (
            <>
              <span className="gangneung-paste-icon">＋</span>
              <strong>이곳을 클릭한 다음 Ctrl + V</strong>
              <span>또는 이미지 파일을 끌어다 놓으세요.</span>
              <small>PNG · JPG · WEBP / 최대 15MB</small>
            </>
          )}
        </div>
        <input ref={fileRef} className="gangneung-file-input" type="file" accept="image/png,image/jpeg,image/webp" onChange={(event) => useFile(event.target.files?.[0])} />
        <button type="button" className="gangneung-choose-file" onClick={() => fileRef.current?.click()}>내 컴퓨터에서 이미지 선택</button>
        <div className="gangneung-admin-actions">
          <button type="button" className="gangneung-secondary-button" disabled={index === 0 || busy} onClick={() => goTo(index - 1)}>이전</button>
          <button type="button" disabled={!image || busy} onClick={saveAndNext}>{busy ? "저장 중..." : index === 11 ? "12번 저장 완료" : "저장하고 다음 이미지"}</button>
        </div>
        <p className="gangneung-admin-message" aria-live="polite">{message}</p>
        <div className="gangneung-admin-list">
          {gangneungPlaces.map((place, i) => (
            <button type="button" key={place.id} className={i === index ? "is-current" : ""} onClick={() => goTo(i)} disabled={busy}>
              <span>{place.id}</span>{place.name}<b>{done.includes(place.id) ? "저장됨" : i === index ? "현재" : "대기"}</b>
            </button>
          ))}
        </div>
        <p className="gangneung-admin-note">저장 위치: Supabase Storage / posters / regions / gangwon / gangneung / details</p>
      </section>
    </main>
  );
}
