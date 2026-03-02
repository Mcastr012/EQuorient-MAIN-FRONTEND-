import './App.css';
import { DashboardLayout, SessionRow, TrendIndicator } from './components/dashboard';
import { OptionCard, PrimaryButton, SecondaryButton, SelectField } from './components/forms';
import { ContextHeader, EQLogoSimple, PageContainer, ProgressHeader, SoftCard } from './components/layout';
import { SessionScreen, SessionStartScreen, WrapUpScreen } from './components/session';
import { useOnboardingFlow } from './flow/useOnboardingFlow';
import {
  ONBOARDING_TOTAL,
  STEP1_OPTIONS,
  STEP2_OPTIONS,
  STEP3_OPTIONS,
  STEP4_OPTIONS,
  TEAM_OPTIONS,
  TONE_OPTIONS,
  isDashboardScreen
} from './flow/types';
import { OnboardingStepShell } from './screens/OnboardingStepShell';

function App() {
  const flow = useOnboardingFlow();

  const renderScreen = () => {
    switch (flow.currentScreen) {
      case 'landing':
        return (
          <PageContainer showLogo showWordmark>
            <ContextHeader mode="Entry" goal="Choose your path to begin" />
            <h1 className="screen-title large">Welcome to EQuorient</h1>
            <p className="screen-subtitle">Select whether you are a new user or returning user.</p>

            <div className="footer-stack">
              <PrimaryButton title="New User" onClick={flow.startNewUserFlow} />
              <SecondaryButton title="Returning User" onClick={flow.startReturningUserFlow} />
            </div>
          </PageContainer>
        );

      case 'signUp':
        return (
          <PageContainer showLogo>
            <ContextHeader mode="Entry" goal="Create account with name, email, and password" />
            <h1 className="screen-title large">Sign Up</h1>

            <input className="form-field" placeholder="Name" value={flow.fullName} onChange={(event) => flow.setFullName(event.target.value)} />
            <input
              className="form-field"
              placeholder="Email"
              value={flow.email}
              onChange={(event) => flow.setEmail(event.target.value)}
              autoCapitalize="off"
              autoCorrect="off"
            />
            <input
              className="form-field"
              placeholder="Password"
              type="password"
              value={flow.password}
              onChange={(event) => flow.setPassword(event.target.value)}
            />

            <div className="footer-row">
              <SecondaryButton title="Back" onClick={() => flow.go('landing')} />
              <PrimaryButton title="Create Account" disabled={!flow.hasSignupFields} onClick={flow.completeSignup} />
            </div>
          </PageContainer>
        );

      case 'login':
        return (
          <PageContainer showLogo>
            <ContextHeader mode="Entry" goal="Sign in to continue to your dashboard" />
            <h1 className="screen-title large">Login</h1>

            <input
              className="form-field"
              placeholder="Email"
              value={flow.email}
              onChange={(event) => flow.setEmail(event.target.value)}
              autoCapitalize="off"
              autoCorrect="off"
            />
            <input
              className="form-field"
              placeholder="Password"
              type="password"
              value={flow.password}
              onChange={(event) => flow.setPassword(event.target.value)}
            />

            <div className="footer-row">
              <SecondaryButton title="Back" onClick={() => flow.go('landing')} />
              <PrimaryButton title="Login" disabled={!flow.hasLoginFields} onClick={flow.completeLogin} />
            </div>
          </PageContainer>
        );

      case 'accountCreated':
        return (
          <PageContainer showLogo>
            <ContextHeader mode="Account Setup" goal="Confirm account and continue to onboarding" />
            <h1 className="screen-title large">Account Created</h1>
            <p className="screen-subtitle">Your account is ready. Next, we&apos;ll build your leadership profile.</p>

            <div className="footer-row">
              <SecondaryButton title="Back" onClick={() => flow.go('signUp')} />
              <PrimaryButton title="Continue" onClick={() => flow.go('onboardingIntro')} />
            </div>
          </PageContainer>
        );

      case 'onboardingIntro':
        return (
          <PageContainer showLogo>
            <h1 className="screen-title">Onboarding Intro</h1>
            <p className="screen-subtitle">You will answer a few short questions so EQuorient can tailor your sessions.</p>

            <div className="footer-row">
              <SecondaryButton title="Back" onClick={() => flow.go('accountCreated')} />
              <PrimaryButton title="Start Onboarding" onClick={() => flow.go('onboardingStep1')} />
            </div>
          </PageContainer>
        );

      case 'onboardingStep1':
        return (
          <OnboardingStepShell
            step={1}
            title="What brought you here today?"
            helperText="Thank you - this helps me tailor your coaching."
            selectedValue={flow.reasonForJoining}
            options={STEP1_OPTIONS}
            onSelect={flow.setReasonForJoining}
            nextDisabled={!flow.reasonForJoining}
            onBack={() => flow.go('onboardingIntro')}
            onNext={() => flow.go('onboardingStep2')}
          />
        );

      case 'onboardingStep2':
        return (
          <OnboardingStepShell
            step={2}
            title="How many people rely on your leadership right now?"
            helperText="This helps me understand your scale of impact."
            selectedValue={flow.leadershipScope}
            options={STEP2_OPTIONS}
            onSelect={flow.setLeadershipScope}
            nextDisabled={!flow.leadershipScope}
            onBack={() => flow.go('onboardingStep1')}
            onNext={() => flow.go('onboardingStep3')}
          />
        );

      case 'onboardingStep3':
        return (
          <OnboardingStepShell
            step={3}
            title="How do you prefer to be supported?"
            helperText="Perfect - I’ll match your tone as we work together."
            selectedValue={flow.coachingTone}
            options={STEP3_OPTIONS}
            onSelect={flow.setCoachingTone}
            nextDisabled={!flow.coachingTone}
            onBack={() => flow.go('onboardingStep2')}
            onNext={() => flow.go('onboardingStep4')}
          />
        );

      case 'onboardingStep4':
        return (
          <OnboardingStepShell
            step={4}
            introLine="Help EQuorient understand how you make decisions under pressure."
            title="When the pace accelerates and interference is high, what do you usually do first?"
            helperText="Thank you. That helps me understand how you naturally move when pressure rises."
            selectedValue={flow.domainChoice}
            options={STEP4_OPTIONS}
            onSelect={flow.setDomainChoice}
            nextDisabled={!flow.domainChoice}
            onBack={() => flow.go('onboardingStep3')}
            onNext={() => flow.go('onboardingComplete')}
          />
        );

      case 'onboardingComplete':
        return (
          <PageContainer showLogo>
            <h1 className="screen-title">Onboarding Complete</h1>
            <h2 className="screen-subheader">Your Blueprint Is Ready</h2>
            <p className="screen-subtitle">Great work. Your leadership profile is complete.</p>

            <div className="footer-row">
              <SecondaryButton title="Back" onClick={() => flow.go('onboardingStep4')} />
              <PrimaryButton title="View Blueprint" onClick={() => flow.go('blueprintGenerated')} />
            </div>
          </PageContainer>
        );

      case 'blueprintGenerated':
        return (
          <PageContainer showLogo>
            <ProgressHeader step={5} total={ONBOARDING_TOTAL} />
            <p className="step-label">Step 5 of {ONBOARDING_TOTAL}</p>
            <h1 className="screen-title">Your Leadership Blueprint</h1>
            <p className="screen-subtitle">Here&apos;s a quick snapshot based on your answers.</p>

            <SoftCard>
              <div className="blueprint-content">
                <p className="muted-label">Band:</p>
                <p className="value-line">Functional (steady with spikes)</p>
                <hr />
                <p className="muted-label">You tend to:</p>
                <p className="value-line bullets">
                  • regain clarity fastest with structure
                  <br />• slow down to integrate information
                  <br />• consult key people before committing
                </p>
                <hr />
                <p className="muted-label">Best first step:</p>
                <p className="value-line">A quick reset + map priorities before action.</p>
                <p className="small-muted">You can edit this later in Settings.</p>
              </div>
            </SoftCard>

            <div className="footer-row">
              <SecondaryButton title="Back" onClick={() => flow.go('onboardingComplete')} />
              <PrimaryButton title="Enter App" onClick={() => flow.go('firstTimeGuidance')} />
            </div>
          </PageContainer>
        );

      case 'firstTimeGuidance':
        return (
          <PageContainer showLogo showWordmark>
            <h1 className="screen-title medium">Welcome to EQuorient</h1>
            <p className="screen-subtitle">Goal: Begin your first clarity session</p>

            <SoftCard>
              <h3 className="card-title">What you&apos;ll get</h3>
              <p className="card-copy">
                • a structured decision reset
                <br />• a next step you can take today
                <br />• a simple wrap-up you can track
              </p>
            </SoftCard>

            <div className="footer-row">
              <SecondaryButton title="Back" onClick={() => flow.go('blueprintGenerated')} />
              <PrimaryButton title="Continue" onClick={() => flow.go('dashboardFirstTime')} />
            </div>
          </PageContainer>
        );

      case 'dashboardFirstTime':
        return (
          <DashboardLayout
            topLogo
            bottomCTA
            onStart={() => flow.startSession('dashboardActive')}
            onSettings={flow.openSettings}
            onLogout={flow.logout}
            logo={<EQLogoSimple showWordmark compact />}
          >
            <h1 className="screen-title medium">Welcome, {flow.safeName}</h1>
            <p className="screen-subtitle">You&apos;re ready for your first clarity session.</p>

            <SoftCard>
              <h3 className="card-title">No trends yet</h3>
              <p className="card-copy">Complete your first session to unlock insights like clarity, confidence, and well-being.</p>
            </SoftCard>

            <SoftCard>
              <h3 className="card-title">What you&apos;ll get</h3>
              <p className="card-copy">
                • a structured decision reset
                <br />• a next step you can take today
                <br />• a simple wrap-up you can track
              </p>
            </SoftCard>
          </DashboardLayout>
        );

      case 'firstSessionStart':
        return (
          <SessionStartScreen
            text={flow.mentalSpaceText}
            permissionMessage={flow.permissionMessage}
            isRecording={flow.isRecording}
            onChangeText={flow.setMentalSpaceText}
            onMicTap={flow.handleMicTap}
            onSubmit={flow.submitSessionStart}
            canSubmit={flow.hasMentalSpaceText}
          />
        );

      case 'sessionChat':
        return (
          <SessionScreen
            timestampLabel={flow.sessionStartedTimestampLabel}
            content={`Return Text. Return Text. Return Text.\nReturn Text. Return Text. Return Text.\nReturn Text. Return Text. Return Text.\nReturn Text. Return Text. Return Text.\nReturn Text. Return Text. Return Text.`}
            inputText={flow.chatInput}
            onInputChange={flow.setChatInput}
            onEnter={flow.goToSessionWrapUp}
            chips={[
              { title: 'Regulate', action: () => {} },
              { title: 'Mirror', action: () => {} },
              { title: 'Next Steps', action: flow.goToSessionWrapUp }
            ]}
          />
        );

      case 'sessionWrapUp':
        return (
          <WrapUpScreen
            sessionStartedLabel={flow.sessionStartedTimestampLabel}
            wrapUpLabel={flow.wrapUpTimestampLabel}
            clarityScore={flow.clarityScore}
            confidenceScore={flow.confidenceScore}
            wellbeingScore={flow.wellbeingScore}
            onClarityChange={flow.setClarityScore}
            onConfidenceChange={flow.setConfidenceScore}
            onWellbeingChange={flow.setWellbeingScore}
            inputText={flow.wrapInput}
            onInputChange={flow.setWrapInput}
            onSave={flow.submitWrapup}
          />
        );

      case 'sessionConfirmation':
        return (
          <PageContainer showLogo showWordmark>
            <h1 className="screen-title">Session saved</h1>
            <p className="screen-subtitle">Saved at {flow.savedTimestampLabel}</p>
            <p className="screen-subtitle">{flow.sessionSavedMessage}</p>

            <SoftCard>
              <h3 className="card-title">Takeaways</h3>
              <p className="card-copy">
                • You named the main pressure clearly.
                <br />• You picked a realistic next step.
              </p>
            </SoftCard>

            <div className="footer-stack">
              <PrimaryButton title="Next step" onClick={() => flow.startSession(flow.currentDashboardScreen)} />
              <SecondaryButton title="Back to dashboard" onClick={flow.finalizeSession} />
            </div>
          </PageContainer>
        );

      case 'dashboardActive':
      case 'dashboardReturning':
        return (
          <DashboardLayout
            topLogo
            bottomCTA
            onStart={() => flow.startSession(flow.currentScreen === 'dashboardActive' ? 'dashboardActive' : 'dashboardReturning')}
            onSettings={flow.openSettings}
            onLogout={flow.logout}
            logo={<EQLogoSimple showWordmark compact />}
          >
            <h1 className="screen-title medium">Welcome Back, {flow.safeName}</h1>

            <SoftCard>
              <h3 className="card-title">Onboarding Answers</h3>
              <p className="card-copy">Reason: {flow.reasonForJoining ?? 'Not set'}</p>
              <p className="card-copy">Team size: {flow.leadershipScope ?? 'Not set'}</p>
              <p className="card-copy">Support style: {flow.coachingTone ?? 'Not set'}</p>
              <p className="card-copy">Decision style: {flow.domainChoice ?? 'Not set'}</p>
              <button className="inline-link" onClick={flow.openEditProfile}>
                Edit onboarding answers
              </button>
            </SoftCard>

            <div className="capacity-row">
              <span>Capacity Indicator:</span>
              <div className="capacity-track">
                <div className="capacity-fill" />
              </div>
            </div>

            <h3 className="section-title">Trends:</h3>
            <p className="card-copy">Over your last 6 sessions, you reported:</p>

            <div className="trend-row">
              <TrendIndicator title="Clarity:" icon="↗" active={flow.activeTrend === 'clarity'} onClick={() => flow.selectTrend('clarity')} />
              <TrendIndicator title="Confidence:" icon="→" active={flow.activeTrend === 'confidence'} onClick={() => flow.selectTrend('confidence')} />
              <TrendIndicator title="Well-Being:" icon="↑" active={flow.activeTrend === 'wellbeing'} onClick={() => flow.selectTrend('wellbeing')} />
            </div>

            <div className="pattern-header">
              <h3 className="section-title">Observed Patterns:</h3>
              <button
                className={`pattern-toggle ${flow.patternsEnabled ? 'on' : 'off'}`}
                onClick={flow.togglePatternsEnabled}
                aria-label={flow.patternsEnabled ? 'Disable observed patterns' : 'Enable observed patterns'}
              >
                <span />
              </button>
            </div>

            <p className="card-copy">
              {flow.patternsEnabled
                ? 'When timelines shift upstream, urgency spikes...'
                : 'Pattern tracking is paused. Turn it on to see insights.'}
              {flow.patternsEnabled ? (
                <span className="inline-actions">
                  {!flow.showPatternDetails ? (
                    <button className="inline-link" onClick={flow.showMorePatterns}>
                      Show me more
                    </button>
                  ) : null}
                  {flow.showPatternDetails ? (
                    <button className="inline-link" onClick={flow.hidePatternDetails}>
                      Hide
                    </button>
                  ) : null}
                </span>
              ) : null}
            </p>

            {flow.showPatternDetails && flow.patternsEnabled ? (
              <SoftCard>
                <p className="card-copy">
                  Your urgency tends to increase when timelines move unexpectedly. Short reset rituals and a 2-step plan usually restore clarity quickly.
                </p>
              </SoftCard>
            ) : null}

            <h3 className="section-title">What Helps You Most:</h3>
            <p className="card-copy">You regain clarity fastest when you map structure first.</p>

            <h3 className="section-title">Recent Sessions:</h3>
            <div className="sessions-list">
              <SessionRow date="Feb 11, 9:12a" focus="Decision pressure" outcome="Step" onClick={() => flow.openRecentSession('Decision pressure')} />
              <SessionRow
                date="Feb 09, 4:19p"
                focus="Upstream shift"
                outcome="Micro-Pause"
                shaded
                onClick={() => flow.openRecentSession('Upstream shift')}
              />
              <SessionRow date="Feb 06, 8:47a" focus="Team tension" outcome="Step" onClick={() => flow.openRecentSession('Team tension')} />
            </div>
          </DashboardLayout>
        );

      case 'settings':
        return (
          <PageContainer showLogo showWordmark>
            <h1 className="screen-title">Profile Settings</h1>
            <p className="screen-subtitle">Update your leadership profile</p>

            <SoftCard>
              <p className="card-copy">Tone: {flow.editTone}</p>
              <p className="card-copy">Team size: {flow.editTeamSize}</p>
              <p className="card-copy">Reason: {flow.editReasonForJoining}</p>
              <p className="card-copy">Decision style: {flow.editDecisionStyle}</p>
            </SoftCard>

            <div className="footer-row">
              <SecondaryButton title="Back" onClick={() => flow.go(flow.currentDashboardScreen)} />
              <PrimaryButton title="Edit Onboarding Answers" onClick={flow.openEditProfile} />
            </div>
          </PageContainer>
        );

      case 'editProfile':
        return (
          <PageContainer showLogo showWordmark>
            <h1 className="screen-title">Edit Profile</h1>

            <SelectField label="Tone" value={flow.editTone} options={TONE_OPTIONS} onChange={flow.setEditTone} />
            <SelectField label="Team size" value={flow.editTeamSize} options={TEAM_OPTIONS} onChange={flow.setEditTeamSize} />
            <SelectField label="Reason for joining" value={flow.editReasonForJoining} options={STEP1_OPTIONS.map((option) => option.value)} onChange={flow.setEditReasonForJoining} />
            <SelectField label="Decision style" value={flow.editDecisionStyle} options={STEP4_OPTIONS.map((option) => option.value)} onChange={flow.setEditDecisionStyle} />

            <p className="card-copy">Do you want to redo onboarding or just edit profile answers?</p>

            <div className="option-stack">
              <OptionCard label="Edit my answers" selected={flow.updateChoice === 'editAnswers'} onClick={() => flow.setUpdateChoice('editAnswers')} />
              <OptionCard
                label="Redo onboarding (10 steps)"
                selected={flow.updateChoice === 'redoOnboarding'}
                onClick={() => flow.setUpdateChoice('redoOnboarding')}
              />
            </div>

            <div className="footer-row">
              <SecondaryButton title="Back" onClick={() => flow.go('settings')} />
              <PrimaryButton title="Save Changes" onClick={flow.saveProfileChanges} />
            </div>
          </PageContainer>
        );

      case 'profileSaved':
        return (
          <PageContainer showLogo showWordmark>
            <h1 className="screen-title">Changes Saved</h1>
            <p className="screen-subtitle">Your profile has been updated.</p>
            <PrimaryButton title="Return to Dashboard" onClick={() => flow.go(flow.currentDashboardScreen)} />
          </PageContainer>
        );

      default:
        return null;
    }
  };

  return <div className={`app-root ${isDashboardScreen(flow.currentScreen) ? 'dashboard-screen' : ''}`}>{renderScreen()}</div>;
}

export default App;
