import type { FormEvent } from 'react';
import { EQLogoSimple } from './layout';
import { RatingSelector } from './forms';

export function SessionStartScreen({
  text,
  permissionMessage,
  isRecording,
  onChangeText,
  onMicTap,
  onSubmit,
  canSubmit
}: {
  text: string;
  permissionMessage: string;
  isRecording: boolean;
  onChangeText: (value: string) => void;
  onMicTap: () => void;
  onSubmit: () => void;
  canSubmit: boolean;
}) {
  const onSubmitForm = (event: FormEvent) => {
    event.preventDefault();
    onSubmit();
  };

  return (
    <div className="session-layout">
      <div className="page-scroll">
        <EQLogoSimple compact />
        <h1 className="screen-title">What&apos;s taking up your mental space right now?</h1>
        <p className="screen-subtitle">Speak or type it out. Don&apos;t worry about making it make sense.</p>
        {permissionMessage ? <p className="error-text">{permissionMessage}</p> : null}
      </div>

      <form className="session-input-bar" onSubmit={onSubmitForm}>
        <input className="session-input" placeholder="Type here" value={text} onChange={(event) => onChangeText(event.target.value)} />
        <button type="button" className="circle-btn" onClick={onMicTap}>
          {isRecording ? '■' : '🎤'}
        </button>
        <button type="submit" className="circle-btn" disabled={!canSubmit}>
          →
        </button>
      </form>
    </div>
  );
}

export function SessionScreen({
  timestampLabel,
  content,
  inputText,
  onInputChange,
  onEnter,
  chips
}: {
  timestampLabel: string;
  content: string;
  inputText: string;
  onInputChange: (value: string) => void;
  onEnter: () => void;
  chips: { title: string; action: () => void }[];
}) {
  return (
    <div className="session-layout">
      <div className="page-scroll">
        <div className="session-header-row">
          <p>EQuorient: ({timestampLabel})</p>
          <EQLogoSimple compact />
        </div>

        <div className="session-text-card">{content}</div>

        <p className="screen-subtitle">What would you like to do next?</p>

        <div className="chip-row">
          {chips.map((chip) => (
            <button key={chip.title} className="chip" onClick={chip.action}>
              {chip.title}
            </button>
          ))}
        </div>
      </div>

      <div className="session-input-bar">
        <input className="session-input" placeholder="Type here" value={inputText} onChange={(event) => onInputChange(event.target.value)} />
        <button type="button" className="circle-btn">
          🎤
        </button>
        <button type="button" className="circle-btn" onClick={onEnter}>
          →
        </button>
      </div>
    </div>
  );
}

export function WrapUpScreen({
  sessionStartedLabel,
  wrapUpLabel,
  clarityScore,
  confidenceScore,
  wellbeingScore,
  onClarityChange,
  onConfidenceChange,
  onWellbeingChange,
  inputText,
  onInputChange,
  onSave
}: {
  sessionStartedLabel: string;
  wrapUpLabel: string;
  clarityScore: number;
  confidenceScore: number;
  wellbeingScore: number;
  onClarityChange: (value: number) => void;
  onConfidenceChange: (value: number) => void;
  onWellbeingChange: (value: number) => void;
  inputText: string;
  onInputChange: (value: string) => void;
  onSave: () => void;
}) {
  return (
    <div className="session-layout">
      <div className="page-scroll">
        <div className="session-header-row">
          <p>EQuorient: ({sessionStartedLabel})</p>
          <EQLogoSimple compact />
        </div>

        <div className="session-text-card short">
          Great. Return Text. Return Text.
          <br />
          Return Text. Return Text.
          <br />
          <br />
          Hope this helps and I&apos;m here to explore this more.
        </div>

        <h2 className="screen-subheader">Session Wrap-Up: ({wrapUpLabel})</h2>

        <RatingSelector title="Improved Clarity?" value={clarityScore} onChange={onClarityChange} />
        <RatingSelector title="Improved Confidence?" value={confidenceScore} onChange={onConfidenceChange} />
        <RatingSelector title="Improved Well-Being" value={wellbeingScore} onChange={onWellbeingChange} />

        <button className="btn btn-primary" onClick={onSave}>
          Save Session
        </button>
      </div>

      <div className="session-input-bar">
        <input className="session-input" placeholder="Type here" value={inputText} onChange={(event) => onInputChange(event.target.value)} />
        <button type="button" className="circle-btn">
          🎤
        </button>
        <button type="button" className="circle-btn" onClick={onSave}>
          →
        </button>
      </div>
    </div>
  );
}

