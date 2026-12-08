function AuthNotice({ message, onSignIn }) {
  return (
    <div className="min-h-screen bg-[#f5efe8] px-4 py-10 text-[#221d1a]">
      <div className="mx-auto max-w-lg rounded-[28px] border border-[#dfd0c1] bg-white/75 p-8 text-center shadow-[0_20px_50px_rgba(72,62,53,0.08)]">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#2b2a28] text-xl font-bold text-[#f6f1ea]">L</div>
        <p className="mt-6 text-[10px] uppercase tracking-[0.28em] text-[#7c6457]">LensPilot access</p>
        <h1 className="mt-3 text-3xl font-semibold">Sign in to save your work</h1>
        <p className="mt-3 text-sm leading-6 text-[#6a625b]">Connect a Google account to keep portfolios private, editable, and available across devices.</p>
        {message && <p className="mt-5 rounded-xl bg-[#f8eee4] p-3 text-left text-sm text-[#775642]">{message}</p>}
        <button onClick={onSignIn} className="mt-6 w-full rounded-full bg-[#2b2a28] px-6 py-3.5 text-sm font-medium text-[#f8f3ee] transition hover:-translate-y-0.5">Continue with Google</button>
      </div>
    </div>
  );
}

export default AuthNotice;
