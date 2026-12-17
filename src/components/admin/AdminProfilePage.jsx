import WebsiteContactSettings from './WebsiteContactSettings';
import LoadingSpinner from '../LoadingSpinner';
import React, { useState, useEffect } from 'react';
import {
  Mail,
  Lock,
  Pencil,
  ShieldCheck,
  Eye,
  EyeOff,
  X,
  KeyRound,
} from 'lucide-react';
import { apiRequest } from '../../utils/adminApi';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function ModalPasswordInput({
  id,
  label,
  value,
  onChange,
  placeholder,
  autoComplete,
  visible,
  onToggleVisible,
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="block text-[11px] uppercase tracking-[0.18em] text-[#E5C99B]/90 font-semibold mb-2"
      >
        {label}
      </label>
      <div className="relative">
        <Lock className="w-4 h-4 text-[#E5C99B]/60 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          id={id}
          type={visible ? 'text' : 'password'}
          autoComplete={autoComplete}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full pl-10 pr-11 py-2.5 rounded-xl bg-[#0D0315] border border-[#E5C99B]/25 focus:border-[#E5C99B] text-sm text-[#F6F1E8] placeholder-[#F6F1E8]/35 focus:outline-none transition-colors"
        />
        <button
          type="button"
          onClick={onToggleVisible}
          aria-label={visible ? `Hide ${label.toLowerCase()}` : `Show ${label.toLowerCase()}`}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-[#F6F1E8]/45 hover:text-[#E5C99B] p-1 cursor-pointer"
        >
          {visible ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
        </button>
      </div>
    </div>
  );
}

export default function AdminProfilePage({ adminUser, onProfileUpdated, onNotify }) {
  const currentEmail = adminUser?.username || '';

  // Edit email popup modal state
  const [emailModalOpen, setEmailModalOpen] = useState(false);
  const [nextEmail, setNextEmail] = useState(currentEmail);
  const [emailError, setEmailError] = useState('');
  const [savingEmail, setSavingEmail] = useState(false);

  // Change password popup modal state
  const [passwordModalOpen, setPasswordModalOpen] = useState(false);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showCurrentPass, setShowCurrentPass] = useState(false);
  const [showNewPass, setShowNewPass] = useState(false);
  const [showConfirmPass, setShowConfirmPass] = useState(false);
  const [passwordError, setPasswordError] = useState('');
  const [savingPassword, setSavingPassword] = useState(false);

  useEffect(() => {
    if (!emailModalOpen && !passwordModalOpen) return undefined;
    const handleKeyDown = (e) => {
      if (e.key !== 'Escape') return;
      if (emailModalOpen && !savingEmail) {
        setEmailModalOpen(false);
        setEmailError('');
      }
      if (passwordModalOpen && !savingPassword) {
        setPasswordModalOpen(false);
        setPasswordError('');
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [emailModalOpen, savingEmail, passwordModalOpen, savingPassword]);

  const openEmailModal = () => {
    setNextEmail(currentEmail);
    setEmailError('');
    setEmailModalOpen(true);
  };

  const closeEmailModal = () => {
    if (savingEmail) return;
    setEmailModalOpen(false);
    setEmailError('');
  };

  const normalizedModalEmail = nextEmail.trim().toLowerCase();
  const isEmailChanged = normalizedModalEmail !== currentEmail.trim().toLowerCase();

  const handleSubmitEmail = async (e) => {
    e.preventDefault();
    setEmailError('');

    if (!normalizedModalEmail || !EMAIL_PATTERN.test(normalizedModalEmail)) {
      setEmailError('Please enter a valid email address.');
      return;
    }

    setSavingEmail(true);
    try {
      const res = await apiRequest('api/admin/profile/email', {
        method: 'PUT',
        body: { email: normalizedModalEmail },
      });
      if (res?.admin) {
        onProfileUpdated?.(res.admin);
      }
      setEmailModalOpen(false);
      onNotify?.(
        res?.changed === false
          ? 'Email address is already up to date.'
          : 'Admin email updated successfully.'
      );
    } catch (err) {
      setEmailError(err.message || 'Failed to update admin email.');
    } finally {
      setSavingEmail(false);
    }
  };

  const openPasswordModal = () => {
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
    setShowCurrentPass(false);
    setShowNewPass(false);
    setShowConfirmPass(false);
    setPasswordError('');
    setPasswordModalOpen(true);
  };

  const closePasswordModal = () => {
    if (savingPassword) return;
    setPasswordModalOpen(false);
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
    setPasswordError('');
  };

  const handleSubmitPassword = async (e) => {
    e.preventDefault();
    setPasswordError('');

    if (!currentPassword) {
      setPasswordError('Please enter your current password.');
      return;
    }
    if (!newPassword || newPassword.length < 6) {
      setPasswordError('New password must be at least 6 characters.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setPasswordError('New password and confirm password do not match.');
      return;
    }
    if (newPassword === currentPassword) {
      setPasswordError('New password must be different from your current password.');
      return;
    }

    setSavingPassword(true);
    try {
      await apiRequest('api/admin/profile/password', {
        method: 'PUT',
        body: {
          currentPassword,
          newPassword,
          confirmPassword,
        },
      });
      setPasswordModalOpen(false);
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      onNotify?.('Admin password updated successfully.');
    } catch (err) {
      setPasswordError(err.message || 'Failed to update password.');
    } finally {
      setSavingPassword(false);
    }
  };

  return (
    <div className="max-w-3xl space-y-6">
      {/* Admin Account Summary Card */}
      <section className="bg-[#160822] border border-[#E5C99B]/20 rounded-2xl p-5 sm:p-6 shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-[#E5C99B]/15 border border-[#E5C99B]/35 flex items-center justify-center text-[#E5C99B] shrink-0">
            <ShieldCheck className="w-7 h-7" />
          </div>
          <div className="min-w-0">
            <div className="text-[10px] uppercase tracking-[0.22em] text-[#E5C99B]/75 font-semibold">
              {adminUser?.role || 'Atelier Administrator'}
            </div>
            <h2 className="font-cinzel text-xl font-semibold text-[#F6F1E8] mt-0.5 truncate">
              {adminUser?.name || 'RAZO Atelier Admin'}
            </h2>
            <p className="text-xs text-[#F6F1E8]/60 mt-1 truncate">
              Signed in as <span className="text-[#E5C99B]">{currentEmail || 'Admin'}</span>
            </p>
          </div>
        </div>
      </section>

      <WebsiteContactSettings onNotify={onNotify} />

      {/* Account Email Card */}
      <section className="bg-[#160822] border border-[#E5C99B]/20 rounded-2xl p-5 sm:p-6 shadow-xl space-y-4">
        <div className="border-b border-[#E5C99B]/15 pb-4">
          <h3 className="font-cinzel text-base sm:text-lg font-semibold text-[#F6F1E8]">
            Account Email
          </h3>
          <p className="text-xs text-[#F6F1E8]/60 mt-1">
            Click the edit icon to change the email address used to sign in to RAZO Atelier Admin.
          </p>
        </div>

        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-[#0D0315] border border-[#E5C99B]/20 flex items-center justify-center text-[#E5C99B] shrink-0">
              <Mail className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <div className="text-[11px] uppercase tracking-[0.18em] text-[#E5C99B]/80 font-semibold">
                Admin Email
              </div>
              <div className="text-sm text-[#F6F1E8] font-medium truncate mt-0.5">
                {currentEmail || 'Not set'}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={openEmailModal}
            aria-label="Edit email"
            title="Edit email"
            className="p-2.5 rounded-xl bg-[#1A0A26] hover:bg-[#E5C99B] border border-[#E5C99B]/30 text-[#E5C99B] hover:text-[#120719] transition-all cursor-pointer shrink-0"
          >
            <Pencil className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* Password Section */}
      <section className="bg-[#160822] border border-[#E5C99B]/20 rounded-2xl p-5 sm:p-6 shadow-xl space-y-4">
        <div className="border-b border-[#E5C99B]/15 pb-4">
          <h3 className="font-cinzel text-base sm:text-lg font-semibold text-[#F6F1E8]">
            Password & Security
          </h3>
          <p className="text-xs text-[#F6F1E8]/60 mt-1">
            Your password is encrypted. Click the edit icon to set a new password.
          </p>
        </div>

        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-[#0D0315] border border-[#E5C99B]/20 flex items-center justify-center text-[#E5C99B] shrink-0">
              <Lock className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <div className="text-[11px] uppercase tracking-[0.18em] text-[#E5C99B]/80 font-semibold">
                Password
              </div>
              <div className="text-sm tracking-[0.25em] text-[#F6F1E8]/85 font-medium mt-0.5 select-none">
                ************
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={openPasswordModal}
            aria-label="Change password"
            title="Change password"
            className="p-2.5 rounded-xl bg-[#1A0A26] hover:bg-[#E5C99B] border border-[#E5C99B]/30 text-[#E5C99B] hover:text-[#120719] transition-all cursor-pointer shrink-0"
          >
            <Pencil className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* Edit Email Popup Modal */}
      {emailModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
          onClick={closeEmailModal}
        >
          <div
            className="w-full max-w-md bg-[#160822] border border-[#E5C99B]/25 rounded-2xl p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="edit-email-modal-title"
          >
            <div className="flex items-start justify-between gap-4 mb-5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#E5C99B]/15 border border-[#E5C99B]/30 text-[#E5C99B] flex items-center justify-center">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h2
                    id="edit-email-modal-title"
                    className="font-cinzel text-lg font-semibold text-[#F6F1E8]"
                  >
                    Edit Email
                  </h2>
                  <p className="text-xs text-[#F6F1E8]/55">
                    Update your administrator sign-in email
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={closeEmailModal}
                aria-label="Close modal"
                className="p-1 text-[#F6F1E8]/50 hover:text-[#F6F1E8] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {emailError && (
              <div
                role="alert"
                className="mb-4 px-4 py-3 rounded-xl bg-rose-500/10 border border-rose-400/30 text-xs text-rose-200"
              >
                {emailError}
              </div>
            )}

            <form onSubmit={handleSubmitEmail} className="space-y-4">
              <div>
                <label
                  htmlFor="razo-edit-email-input"
                  className="block text-[11px] uppercase tracking-[0.18em] text-[#E5C99B]/90 font-semibold mb-2"
                >
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-[#E5C99B]/60 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="razo-edit-email-input"
                    type="email"
                    autoFocus
                    value={nextEmail}
                    onChange={(e) => {
                      setNextEmail(e.target.value);
                      if (emailError) setEmailError('');
                    }}
                    placeholder="Enter new admin email"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#0D0315] border border-[#E5C99B]/25 focus:border-[#E5C99B] text-sm text-[#F6F1E8] placeholder-[#F6F1E8]/35 focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={closeEmailModal}
                  disabled={savingEmail}
                  className="px-4 py-2.5 rounded-xl border border-[#E5C99B]/25 text-xs font-semibold text-[#F6F1E8]/80 hover:text-[#F6F1E8] hover:bg-[#1E0B2D] disabled:opacity-50 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingEmail || !isEmailChanged}
                  className="px-5 py-2.5 rounded-xl bg-[#E5C99B] hover:bg-[#F2DFBE] disabled:opacity-50 disabled:cursor-not-allowed text-[#120719] text-xs font-bold uppercase tracking-wider transition-all inline-flex items-center gap-2 cursor-pointer"
                >
                  {savingEmail && <LoadingSpinner size={14} />}
                  <span>Submit</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Change Password Popup Modal */}
      {passwordModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
          onClick={closePasswordModal}
        >
          <div
            className="w-full max-w-md bg-[#160822] border border-[#E5C99B]/25 rounded-2xl p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="change-password-modal-title"
          >
            <div className="flex items-start justify-between gap-4 mb-5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#E5C99B]/15 border border-[#E5C99B]/30 text-[#E5C99B] flex items-center justify-center">
                  <KeyRound className="w-5 h-5" />
                </div>
                <div>
                  <h2
                    id="change-password-modal-title"
                    className="font-cinzel text-lg font-semibold text-[#F6F1E8]"
                  >
                    Change Password
                  </h2>
                  <p className="text-xs text-[#F6F1E8]/55">
                    Verify your current password to continue
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={closePasswordModal}
                aria-label="Close modal"
                className="p-1 text-[#F6F1E8]/50 hover:text-[#F6F1E8] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {passwordError && (
              <div
                role="alert"
                className="mb-4 px-4 py-3 rounded-xl bg-rose-500/10 border border-rose-400/30 text-xs text-rose-200"
              >
                {passwordError}
              </div>
            )}

            <form onSubmit={handleSubmitPassword} className="space-y-4">
              <ModalPasswordInput
                id="razo-current-password"
                label="Current Password"
                value={currentPassword}
                onChange={setCurrentPassword}
                placeholder="Enter current password"
                autoComplete="current-password"
                visible={showCurrentPass}
                onToggleVisible={() => setShowCurrentPass((prev) => !prev)}
              />

              <ModalPasswordInput
                id="razo-new-password"
                label="New Password"
                value={newPassword}
                onChange={setNewPassword}
                placeholder="Enter new password (min 6 characters)"
                autoComplete="new-password"
                visible={showNewPass}
                onToggleVisible={() => setShowNewPass((prev) => !prev)}
              />

              <ModalPasswordInput
                id="razo-confirm-password"
                label="Confirm Password"
                value={confirmPassword}
                onChange={setConfirmPassword}
                placeholder="Re-enter new password"
                autoComplete="new-password"
                visible={showConfirmPass}
                onToggleVisible={() => setShowConfirmPass((prev) => !prev)}
              />

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={closePasswordModal}
                  disabled={savingPassword}
                  className="px-4 py-2.5 rounded-xl border border-[#E5C99B]/25 text-xs font-semibold text-[#F6F1E8]/80 hover:text-[#F6F1E8] hover:bg-[#1E0B2D] disabled:opacity-50 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingPassword}
                  className="px-5 py-2.5 rounded-xl bg-[#E5C99B] hover:bg-[#F2DFBE] disabled:opacity-60 text-[#120719] text-xs font-bold uppercase tracking-wider transition-all inline-flex items-center gap-2 cursor-pointer"
                >
                  {savingPassword && <LoadingSpinner size={14} />}
                  <span>Submit</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
