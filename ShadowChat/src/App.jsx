
import React, { useEffect, useState } from 'react';
import {
  House, MessageCircle, Clapperboard, Sparkles, Radio, BookOpen,
  Search, Bell, Plus, ChevronLeft, MoreHorizontal, Users, ShieldCheck,
  ArrowUpLeft, CircleHelp, Settings, Compass, Send, Paperclip, Smile,
  Camera, UserRound, Save, X, ImagePlus, Database, Lock, Sliders,
  Folder, Sticker, Globe, CreditCard, Coins, ChevronDown, ChevronRight,
  Smartphone, Languages, Wallet
} from 'lucide-react';

const tabs = [
  ['home', 'خانه', House],
  ['chat', 'چت', MessageCircle],
  ['media', 'فیلم و سریال', Clapperboard],
  ['ai', 'Abin AI', Sparkles],
  ['sub', 'ShadowSub', Radio],
  ['book', 'کتاب من', BookOpen]
];

const chats = [
  ['گروه نویسندگان سایه', 'فصل جدید رو بررسی کردید؟', '۱۲:۴۸', 'س', 'violet', 3],
  ['ریچارد', 'بعداً درباره‌اش حرف می‌زنیم.', 'دیروز', 'ر', 'rose', 0],
  ['نوزومی', 'همه‌چیز آماده است ✨', 'دیروز', 'ن', 'blue', 0],
  ['کانال اخبار Shadow', 'خبرهای تازه منتشر شد.', 'سه‌شنبه', 'ش', 'gold', 0]
];

const defaultProfile = {
  displayName: 'آبین',
  username: 'abin_kentajuro',
  bio: 'به دنیای Shadow خوش اومدی.',
  status: 'در دسترس',
  avatar: ''
};

const settingItems = [
  { id: 'edit-profile', title: 'ویرایش پروفایل', desc: 'نام، عکس، نام کاربری و بیوگرافی', icon: UserRound },
  { id: 'security', title: 'امنیت', desc: 'رمز عبور و محافظت از حساب', icon: Lock },
  { id: 'storage', title: 'داده‌ها و ذخیره‌سازی', desc: 'مدیریت حافظه و اطلاعات برنامه', icon: Database },
  { id: 'general', title: 'تنظیمات عمومی', desc: 'شخصی‌سازی تجربهٔ شدوچت', icon: Sliders },
  { id: 'folders', title: 'پوشه‌ها', desc: 'دسته‌بندی گفت‌وگوها', icon: Folder },
  { id: 'stickers', title: 'استیکر و ایموجی', desc: 'مدیریت مجموعه‌های استیکر', icon: Sticker },
  { id: 'permissions', title: 'دسترسی‌ها', desc: 'مجوزهای برنامه', icon: Smartphone },
  { id: 'language', title: 'زبان', desc: 'زبان نمایش برنامه', icon: Languages },
  { id: 'manage-accounts', title: 'مدیریت حساب‌ها', desc: 'بررسی و مدیریت حساب‌های متصل', icon: Users },
  { id: 'points', title: 'مدیریت امتیازها', desc: 'موجودی و تاریخچهٔ امتیازها', icon: Coins },
  { id: 'credit', title: 'اعتبار', desc: 'اعتبار و تراکنش‌های حساب', icon: Wallet }
];

function Avatar({ children, color = 'violet', src, className = '' }) {
  return (
    <div className={`avatar ${color} ${className}`}>
      {src ? <img src={src} alt="عکس پروفایل" /> : children}
    </div>
  );
}

export default function App() {
  const [active, setActive] = useState('home');
  const [selected, setSelected] = useState(0);
  const [message, setMessage] = useState('');
  const [profile, setProfile] = useState(defaultProfile);
  const [draft, setDraft] = useState(defaultProfile);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem('shadowchat_profile');
      if (stored) {
        const parsed = { ...defaultProfile, ...JSON.parse(stored) };
        setProfile(parsed);
        setDraft(parsed);
      }
    } catch {
      // استفاده از پروفایل پیش‌فرض
    }
  }, []);

  const current = tabs.find(t => t[0] === active) || tabs[0];
  const Icon = current[2];

  function openSettings() {
    setActive('settings');
  }

  function openProfile() {
    setDraft(profile);
    setSaved(false);
    setActive('profile');
  }

  function updateDraft(key, value) {
    setDraft(prev => ({ ...prev, [key]: value }));
    setSaved(false);
  }

  function saveProfile(e) {
    e.preventDefault();
    const clean = {
      ...draft,
      displayName: draft.displayName.trim(),
      username: draft.username.trim().replace(/^@/, '').replace(/\s/g, '')
    };

    if (!clean.displayName || !clean.username) return;

    setProfile(clean);
    localStorage.setItem('shadowchat_profile', JSON.stringify(clean));
    setDraft(clean);
    setSaved(true);
  }

  function chooseAvatar(e) {
    const file = e.target.files?.[0];
    if (!file || !file.type.startsWith('image/')) return;

    if (file.size > 3 * 1024 * 1024) {
      alert('حجم عکس باید کمتر از ۳ مگابایت باشد.');
      e.target.value = '';
      return;
    }

    const reader = new FileReader();
    reader.onload = () => updateDraft('avatar', String(reader.result));
    reader.readAsDataURL(file);
  }

  function openSettingItem(id) {
    if (id === 'edit-profile') {
      openProfile();
    } else if (id === 'manage-accounts') {
      setActive('accounts');
    } else {
      setActive(`setting-${id}`);
    }
  }

  function pageTitle() {
    if (active === 'settings') return 'تنظیمات';
    if (active === 'accounts') return 'حساب‌ها';
    if (active === 'profile') return 'ویرایش پروفایل';
    if (active.startsWith('setting-')) {
      const item = settingItems.find(x => x.id === active.replace('setting-', ''));
      return item?.title || 'تنظیمات';
    }
    return current[1];
  }

  return (
    <div className="shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="logo">S</div>
          <div><b>SHADOW<span>CHAT</span></b><small>ارتباطی فراتر از پیام</small></div>
        </div>

        <button className="profile profile-open" onClick={openSettings}>
          <Avatar src={profile.avatar}>{profile.displayName.slice(0, 1) || 'آ'}</Avatar>
          <div><b>{profile.displayName}</b><small>@{profile.username}</small></div>
          <MoreHorizontal size={18} />
        </button>

        <label>منوی اصلی</label>
        {tabs.map(([id, name, I]) => (
          <button key={id} onClick={() => setActive(id)}
            className={'nav ' + (active === id ? 'active' : '')}>
            <I size={19} />{name}{id === 'chat' && <i />}
          </button>
        ))}

        <label>بخش‌های بیشتر</label>
        <button className="nav"><Compass size={19} />کاوش</button>
        <button className="nav"><Users size={19} />گروه‌ها و کانال‌ها</button>
        <button className="nav"><ShieldCheck size={19} />امنیت حساب</button>
        <button className={'nav ' + (['settings', 'accounts', 'profile'].includes(active) || active.startsWith('setting-') ? 'active' : '')}
          onClick={openSettings}>
          <Settings size={19} />تنظیمات
        </button>

        <div className="help">
          <CircleHelp /><b>به راهنمایی نیاز داری؟</b>
          <p>راهنمای ShadowChat همیشه در دسترس است.</p>
          <button>مشاهده راهنما <ChevronLeft size={15} /></button>
        </div>
        <button className="sidefoot" onClick={openSettings}>
          <Settings size={15} /> تنظیمات <span>نسخه ۱.۰</span>
        </button>
      </aside>

      <main>
        <header>
          <div className="mobilebrand"><div className="logo">S</div><b>SHADOW<span>CHAT</span></b></div>
          <div className="crumb">فضای کار　‹　<b>{pageTitle()}</b></div>
          <div className="tools">
            <button><Search /></button>
            <button className="bell"><Bell /></button>
            <button className="header-avatar" onClick={openSettings}>
              <Avatar src={profile.avatar}>{profile.displayName.slice(0, 1) || 'آ'}</Avatar>
            </button>
          </div>
        </header>

        {active === 'settings' ? (
          <div className="content settings-content">
            <section className="settings-heading">
              <div>
                <small>SHADOWCHAT · PERSONAL SPACE</small>
                <h1>تنظیمات</h1>
                <p>حساب و برنامهٔ خودت را مدیریت کن.</p>
              </div>
            </section>

            <button className="settings-profile-card" onClick={openProfile}>
              <Avatar src={profile.avatar}>{profile.displayName.slice(0, 1) || 'آ'}</Avatar>
              <div className="settings-profile-info">
                <b>{profile.displayName}</b>
                <small>@{profile.username}</small>
                <span>{profile.status || 'بدون وضعیت'}</span>
              </div>
              <ChevronLeft />
            </button>

            <button className="accounts-entry" onClick={() => setActive('accounts')}>
              <div className="settings-icon"><Users /></div>
              <div><b>حساب‌ها</b><small>حساب‌های متصل و مدیریت آن‌ها</small></div>
              <ChevronLeft />
            </button>

            <div className="settings-section-title">
              <b>ابزارهای تنظیمات</b>
              <small>شخصی‌سازی و مدیریت شدوچت</small>
            </div>

            <div className="settings-list">
              {settingItems.map(item => {
                const I = item.icon;
                return (
                  <button className="settings-item" key={item.id}
                    onClick={() => openSettingItem(item.id)}>
                    <div className="settings-icon"><I /></div>
                    <div className="settings-item-text">
                      <b>{item.title}</b>
                      <small>{item.desc}</small>
                    </div>
                    <ChevronLeft className="settings-arrow" />
                  </button>
                );
              })}
            </div>
          </div>
        ) : active === 'accounts' ? (
          <div className="content settings-content">
            <section className="settings-heading">
              <button className="back-settings" onClick={openSettings}>
                <ChevronRight size={18} /> بازگشت به تنظیمات
              </button>
              <small>SHADOWCHAT · ACCOUNTS</small>
              <h1>حساب‌ها</h1>
              <p>حساب‌های خودت را مشاهده و مدیریت کن.</p>
            </section>

            <div className="accounts-card">
              <div className="accounts-card-head">
                <b>حساب فعلی</b>
                <span>فعال</span>
              </div>
              <div className="account-user">
                <Avatar src={profile.avatar}>{profile.displayName.slice(0, 1) || 'آ'}</Avatar>
                <div><b>{profile.displayName}</b><small>@{profile.username}</small></div>
                <ShieldCheck className="account-check" />
              </div>
              <div className="account-details">
                <div><span>وضعیت حساب</span><b>فعال</b></div>
                <div><span>نوع حساب</span><b>شخصی</b></div>
              </div>
            </div>

            <div className="accounts-note">
              <Users />
              <div><b>مدیریت حساب‌های دیگر</b>
                <p>امکان افزودن و جابه‌جایی بین حساب‌ها در نسخهٔ بعدی فعال می‌شود.</p>
              </div>
            </div>

            <button className="settings-item account-edit" onClick={openProfile}>
              <div className="settings-icon"><UserRound /></div>
              <div className="settings-item-text"><b>ویرایش اطلاعات حساب</b><small>تغییر مشخصات پروفایل فعلی</small></div>
              <ChevronLeft className="settings-arrow" />
            </button>
          </div>
        ) : active === 'profile' ? (
          <div className="content profile-content">
            <section className="welcome">
              <div><small>●　حساب شخصی تو</small><h1>ویرایش پروفایل <em>✦</em></h1>
                <p>اطلاعاتی که دیگران در پروفایل تو می‌بینند.</p></div>
              <button className="primary" onClick={openSettings}><X size={17} /> بستن</button>
            </section>

            <form className="profile-layout" onSubmit={saveProfile}>
              <section className="panel profile-editor">
                <div className="panelhead"><div><b>اطلاعات پروفایل</b><small>هر زمان خواستی می‌توانی تغییرشان بدهی</small></div><UserRound /></div>

                <div className="avatar-editor">
                  <Avatar src={draft.avatar}>{draft.displayName.slice(0, 1) || 'آ'}</Avatar>
                  <div><b>عکس پروفایل</b><small>تصویر دلخواهت را انتخاب کن (حداکثر ۳ مگابایت)</small>
                    <label className="upload-button"><Camera size={16} /> انتخاب عکس
                      <input type="file" accept="image/*" onChange={chooseAvatar} />
                    </label>
                  </div>
                </div>

                <label className="field-label">نام نمایشی</label>
                <input className="profile-input" value={draft.displayName} maxLength={40}
                  onChange={e => updateDraft('displayName', e.target.value)} required />

                <label className="field-label">نام کاربری</label>
                <div className="username-input"><span>@</span><input value={draft.username}
                  onChange={e => updateDraft('username', e.target.value.replace(/[^a-zA-Z0-9_.]/g, ''))}
                  maxLength={24} required /></div>
                <small className="field-hint">فقط حروف انگلیسی، عدد، نقطه و زیرخط مجاز است.</small>

                <label className="field-label">بیوگرافی</label>
                <textarea className="profile-input profile-bio" value={draft.bio} maxLength={160}
                  onChange={e => updateDraft('bio', e.target.value)} />
                <small className="field-hint">{draft.bio.length}/۱۶۰ کاراکتر</small>

                <label className="field-label">وضعیت</label>
                <input className="profile-input" value={draft.status} maxLength={40}
                  onChange={e => updateDraft('status', e.target.value)} />

                <div className="profile-actions">
                  <button className="primary" type="submit"><Save size={17} /> ذخیره تغییرات</button>
                  <button className="cancel-button" type="button" onClick={() => setDraft(profile)}>لغو تغییرات</button>
                  {saved && <span className="saved-note">تغییرات ذخیره شد ✓</span>}
                </div>
              </section>

              <aside className="panel profile-preview">
                <div className="panelhead"><div><b>پیش‌نمایش پروفایل</b><small>نمایی از اطلاعات فعلی</small></div><ImagePlus /></div>
                <div className="preview-avatar"><Avatar src={draft.avatar}>{draft.displayName.slice(0, 1) || 'آ'}</Avatar></div>
                <h2>{draft.displayName || 'نام نمایشی'}</h2>
                <div className="preview-username">@{draft.username || 'username'}</div>
                <p>{draft.bio || 'هنوز بیوگرافی‌ای نوشته نشده است.'}</p>
                <div className="status-chip"><i />{draft.status || 'بدون وضعیت'}</div>
                <div className="preview-foot">SHADOWCHAT · PROFILE</div>
              </aside>
            </form>
          </div>
        ) : active.startsWith('setting-') ? (
          <div className="content settings-content">
            <section className="settings-heading">
              <button className="back-settings" onClick={openSettings}>
                <ChevronRight size={18} /> بازگشت به تنظیمات
              </button>
              <small>SHADOWCHAT · SETTINGS</small>
              <h1>{pageTitle()}</h1>
              <p>این بخش به‌زودی با امکانات کامل فعال می‌شود.</p>
            </section>
            <div className="accounts-note">
              <Settings />
              <div><b>{pageTitle()}</b>
                <p>صفحهٔ این ابزار ساخته شده و تنظیمات قابل استفادهٔ آن در مراحل بعدی اضافه خواهد شد.</p>
              </div>
            </div>
          </div>
        ) : active === 'home' ? (
          <div className="content">
            <section className="welcome">
              <div><small>●　فضای شخصی تو</small><h1>خوش برگشتی، {profile.displayName} <em>✦</em></h1><p>اینجا مرکز ارتباطات و دنیای Shadow توست.</p></div>
              <button className="primary" onClick={() => setActive('chat')}><Plus size={18} /> شروع گفت‌وگوی جدید</button>
            </section>
            <section className="hero">
              <div className="hero-copy"><small>✦　دنیای تو، یک‌جا</small><h2>با هم، دنیای تازه‌ای<br />می‌سازیم.</h2><p>گفت‌وگو کن، کشف کن، داستان بساز و ایده‌هایت را زنده نگه دار.</p><button onClick={() => setActive('chat')}>رفتن به پیام‌ها　<ArrowUpLeft size={16} /></button></div>
              <div className="planet">S</div><span className="caption">SHADOW UNIVERSE　 01 / 06</span>
            </section>
            <section className="stats">
              <article><MessageCircle /><small>گفت‌وگوها</small><b>۱۲</b><span>فضای ارتباطی</span></article>
              <article><Users /><small>گروه‌ها</small><b>۰۴</b><span>همراهان تو</span></article>
              <article><Sparkles /><small>امتیاز Shadow</small><b>۲۵۰</b><span>موجودی آزمایشی</span></article>
              <article><ShieldCheck /><small>وضعیت حساب</small><b className="green">دمو</b><span>نمایش آزمایشی</span></article>
            </section>
            <section className="columns">
              <article className="panel"><div className="panelhead"><div><b>گفت‌وگوهای اخیر</b><small>آخرین ارتباطات تو</small></div><button onClick={() => setActive('chat')}>همه پیام‌ها ‹</button></div>
                {chats.slice(0, 3).map((c, i) => <button className="chatrow" key={c[0]} onClick={() => { setSelected(i); setActive('chat'); }}><Avatar color={c[4]}>{c[3]}</Avatar><div><b>{c[0]}</b><small>{c[1]}</small></div><time>{c[2]}</time>{c[5] > 0 && <i>{c[5]}</i>}</button>)}
              </article>
              <article className="panel"><div className="panelhead"><div><b>دسترسی سریع</b><small>یک شروع سریع</small></div><MoreHorizontal /></div>
                <div className="shortcuts">{tabs.slice(3).map(([id, name, I]) => <button key={id} onClick={() => setActive(id)}><I /><b>{name}</b><small>ورود به بخش</small></button>)}</div>
              </article>
            </section>
            <footer>✦　ShadowChat فقط یک پیام‌رسان نیست؛ خانه‌ای برای دنیای Shadow است.</footer>
          </div>
        ) : active === 'chat' ? (
          <div className="chatpage">
            <aside className="chatlist"><h2>پیام‌ها</h2><p>گفت‌وگوهای تو</p><div className="searchbox"><Search size={16} /> جست‌وجو در پیام‌ها</div>
              {chats.map((c, i) => <button className={'chatrow ' + (selected === i ? 'picked' : '')} key={c[0]} onClick={() => setSelected(i)}><Avatar color={c[4]}>{c[3]}</Avatar><div><b>{c[0]}</b><small>{c[1]}</small></div><time>{c[2]}</time></button>)}
            </aside>
            <section className="window"><div className="windowhead"><Avatar color={chats[selected][4]}>{chats[selected][3]}</Avatar><b>{chats[selected][0]}</b><span>● نمایشی</span><MoreHorizontal /></div>
              <div className="empty"><MessageCircle size={38} /><b>گفت‌وگوی شما اینجاست</b><p>این نسخه فعلاً نمایشی است؛ پیام‌ها هنوز به سرور متصل نیستند.</p><small>SHADOWCHAT · PRIVATE SPACE</small></div>
              <div className="compose"><Paperclip /><input value={message} onChange={e => setMessage(e.target.value)} placeholder="پیامت را بنویس..." /><Smile /><button onClick={() => setMessage('')}><Send /></button></div>
            </section>
          </div>
        ) : (
          <section className="placeholder"><div><Icon size={34} /></div><small>SHADOWCHAT MODULE</small><h1>{current[1]}</h1><p>این بخش در مرحلهٔ طراحی رابط کاربری است.</p><button className="primary" onClick={() => setActive('home')}>بازگشت به خانه　‹</button></section>
        )}
      </main>

      <nav className="mobile-nav">
        {tabs.map(([id, name, I]) => (
          <button key={id} className={active === id ? 'on' : ''} onClick={() => setActive(id)}>
            <I size={19} /><small>{name}</small>
          </button>
        ))}
        <button className={['settings', 'accounts', 'profile'].includes(active) || active.startsWith('setting-') ? 'on' : ''} onClick={openSettings}>
          <Settings size={19} /><small>تنظیمات</small>
        </button>
      </nav>
    </div>
  );
}
