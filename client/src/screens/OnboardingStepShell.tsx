import { ONBOARDING_TOTAL, type Choice } from '../flow/types';
import { OptionCard, PrimaryButton, SecondaryButton } from '../components/forms';
import { PageContainer, ProgressHeader } from '../components/layout';

export function OnboardingStepShell({
  step,
  title,
  introLine,
  helperText,
  options,
  selectedValue,
  onSelect,
  nextDisabled,
  onBack,
  onNext
}: {
  step: number;
  title: string;
  introLine?: string;
  helperText: string;
  options: Choice[];
  selectedValue: string | null;
  onSelect: (value: string) => void;
  nextDisabled: boolean;
  onBack: () => void;
  onNext: () => void;
}) {
  return (
    <PageContainer showLogo>
      <ProgressHeader step={step} total={ONBOARDING_TOTAL} />
      <p className="step-label">Step {step} of {ONBOARDING_TOTAL}</p>
      {introLine ? <p className="screen-subtitle small">{introLine}</p> : null}
      <h1 className="screen-title medium">{title}</h1>
      <p className="step-label">Select 1:</p>

      <div className="option-stack">
        {options.map((option) => (
          <OptionCard key={option.value} label={option.label} selected={selectedValue === option.value} onClick={() => onSelect(option.value)} />
        ))}
      </div>

      <p className="screen-subtitle small centered">{helperText}</p>

      <div className="footer-row">
        <SecondaryButton title="Back" onClick={onBack} />
        <PrimaryButton title="Next" disabled={nextDisabled} onClick={onNext} />
      </div>
    </PageContainer>
  );
}
