
import React, { useState } from 'react';
import {
  House, MessageCircle, Clapperboard, Sparkles, Radio, BookOpen,
  Search, Bell, Plus, ChevronLeft, MoreHorizontal, Users,
  ShieldCheck, ArrowUpLeft, CircleHelp, Settings, Compass,
  Send, Paperclip, Smile, UserPen, Folder,
  LockKeyhole, Languages, Coins, SlidersHorizontal,
  Sticker, Camera, Check, ArrowRight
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
  name: 'آبین',
  username: 'abin',
  bio: 'به دنیای Shadow خوش آمدید.',
  status: 'در دسترس',
  photo: ''
};

const settingItems = [
  { id: 'edit-profile', title: 'ویرایش پروفایل', desc: 'نام، نام کاربری، عکس و بیوگرافی', icon: UserPen },
  { id: 'security', title: 'امنیت، داده‌ها و ذخیره‌سازی', desc: 'امنیت حساب و مدیریت اطلاعات', icon: ShieldCheck },
  { id: 'general', title: 'تنظیمات عمومی', desc: 'ظاهر و رفتار برنامه', icon: SlidersHorizontal },
  { id: 'folders', title: 'پوشه‌ها', desc: 'مدیریت پوشه‌های گفت‌وگو', icon: Folder },
  { id: 'stickers', title: 'استیکر و ایموجی', desc: 'مدیریت استیکرها و شکلک‌ها', icon: Sticker },
  { id: 'permissions', title: 'دسترسی‌ها', desc: 'مجوزهای برنامه', icon: LockKeyhole },
  { id: 'language', title: 'زبان', desc: 'زبان نمایش برنامه', icon: Languages },
  { id: 'account-management', title: 'مدیریت حساب‌ها', desc: 'حساب‌ها و نشست‌های فعال', icon: Users },
  { id: 'points', title: 'مدیریت امتیازها و اعتبار', desc: 'موجودی و امتیازهای Shadow', icon: Coins }
];

function loadProfile() {
  try {
    const saved = localStorage.getItem('shadowchat-profile');
    if (!saved) return defaultProfile;

    const parsed = JSON.parse(saved);

    return {
      ...defaultProfile,
      ...parsed,
      username: String(parsed.username || defaultProfile.username)
    };
  } catch {
    return defaultProfile;
  }
}

function Avatar({ children, color = 'violet' }) {
  return <div className={'avatar ' + color}>{children}</div>;
}

export default function App() {
  const [active, setActive] = useState('home');
  const [selected, setSelected] = useState(0);
  const [message, setMessage] = useState('');
  const [settingsPage, setSettingsPage] = useState('main');
  const [profile, setProfile] = useState(loadProfile);
  const [saved, setSaved] = useState(false);
  const [profileError, setProfileError] = useState('');

  const current = tabs.find(t => t[0] === active) || tabs[0];
  const Icon = current[2];

  function openSettings() {
    setSettingsPage('main');
    setActive('settings');
  }

  function openSettingsPage(page) {
    setSettingsPage(page);
    setActive('settings');
    setProfileError('');
  }

  function goBackSettings() {
    if (settingsPage === 'main') {
      setActive('home');
    } else {
      setSettingsPage('main');
      setProfileError('');
    }
  }

  function updateProfile(key, value) {
    setProfile(previous => ({
      ...previous,
      [key]: value
    }));
    setSaved(false);
    setProfileError('');
  }

  function saveProfile() {
    const cleanUsername = String(profile.username || '')
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9_]/g, '');

    if (!cleanUsername) {
      setProfileError('نام کاربری نمی‌تواند خالی باشد.');
      return;
    }

    const updatedProfile = {
      ...profile,
      name: profile.name.trim(),
      username: cleanUsername
    };

    try {
      localStorage.setItem(
        'shadowchat-profile',
        JSON.stringify(updatedProfile)
      );

      setProfile(updatedProfile);
      setProfileError('');
      setSaved(true);
    } catch {
      setProfileError('ذخیره اطلاعات انجام نشد. دوباره تلاش کن.');
      setSaved(false);
    }
  }

  function uploadPhoto(event) {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setProfileError('فقط فایل تصویری قابل قبول است.');
      return;
    }

    if (file.size > 3 * 1024 * 1024) {
      setProfileError('حجم تصویر باید کمتر از ۳ مگابایت باشد.');
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      updateProfile('photo', reader.result);
    };

    reader.onerror = () => {
      setProfileError('خواندن تصویر با مشکل مواجه شد.');
    };

    reader.readAsDataURL(file);
    event.target.value = '';
  }

  function ProfileAvatar({ size = '' }) {
    return (
      <div className={'avatar ' + size}>
        {profile.photo ? (
          <img src={profile.photo} alt="تصویر پروفایل" />
        ) : (
          profile.name?.trim()?.[0] || 'آ'
        )}
      </div>
    );
  }

  function SettingsHeader({ title, subtitle = 'مدیریت فضای شخصی شما' }) {
    return (
      <div className="settings-title">
        <button className="back-button" onClick={goBackSettings}>
          <ArrowRight size={18} />
          بازگشت
        </button>
        <div>
          <h1>{title}</h1>
          <p>{subtitle}</p>
        </div>
      </div>
    );
  }

  function SettingRow({ item }) {
    const ItemIcon = item.icon;

    return (
      <button
        className="setting-row"
        onClick={() => openSettingsPage(item.id)}
      >
        <span className="setting-icon">
          <ItemIcon size={20} />
        </span>
        <span className="setting-row-text">
          <b>{item.title}</b>
          <small>{item.desc}</small>
        </span>
        <ChevronLeft size={18} className="setting-arrow" />
      </button>
    );
  }

  function SettingsMain() {
    return (
      <div className="content settings-content">
        <SettingsHeader
          title="تنظیمات"
          subtitle="مدیریت حساب و شخصی‌سازی ShadowChat"
        />

        <button
          className="settings-profile-card"
          onClick={() => openSettingsPage('edit-profile')}
        >
          <ProfileAvatar size="settings-avatar" />
          <span className="settings-profile-info">
            <b>{profile.name || 'بدون نام'}</b>
            <small dir="ltr">@{profile.username || 'username'}</small>
            <em>مشاهده و ویرایش پروفایل</em>
          </span>
          <ChevronLeft size={21} />
        </button>

        <h3 className="settings-section-title">حساب‌ها</h3>

        <button
          className="settings-account-card"
          onClick={() => openSettingsPage('accounts')}
        >
          <span className="setting-icon">
            <Users size={21} />
          </span>
          <span className="setting-row-text">
            <b>حساب‌ها</b>
            <small>مدیریت حساب‌های متصل به ShadowChat</small>
          </span>
          <ChevronLeft size={18} className="setting-arrow" />
        </button>

        <h3 className="settings-section-title">ابزارهای تنظیمات</h3>

        <section className="settings-list">
          {settingItems.map(item => (
            <SettingRow key={item.id} item={item} />
          ))}
        </section>
      </div>
    );
  }

  function AccountsPage() {
    return (
      <div className="content settings-content">
        <SettingsHeader
          title="حساب‌ها"
          subtitle="مدیریت حساب‌های شما در ShadowChat"
        />

        <section className="panel accounts-panel">
          <div className="account-current">
            <ProfileAvatar size="settings-avatar" />

            <div>
              <b>{profile.name || 'بدون نام'}</b>
              <small dir="ltr">@{profile.username || 'username'}</small>
              <span className="account-active">
                <i /> حساب فعلی
              </span>
            </div>

            <Check size={20} className="account-check" />
          </div>

          <div className="account-note">
            در حال حاضر این حساب روی این نسخه از برنامه نمایش داده می‌شود.
          </div>

          <button
            className="account-action"
            onClick={() => openSettingsPage('edit-profile')}
          >
            <UserPen size={18} />
            ویرایش اطلاعات پروفایل
            <ChevronLeft size={17} />
          </button>

          <button
            className="account-action"
            onClick={() => openSettingsPage('account-management')}
          >
            <Settings size={18} />
            مدیریت حساب‌ها
            <ChevronLeft size={17} />
          </button>
        </section>
      </div>
    );
  }

  function EditProfilePage() {
    return (
      <div className="content settings-content">
        <SettingsHeader
          title="ویرایش پروفایل"
          subtitle="اطلاعات نمایشی حساب خود را تغییر بده"
        />

        <div className="profile-layout">
          <section className="panel profile-editor">
            <div className="avatar-editor">
              <ProfileAvatar size="settings-avatar" />

              <div>
                <b>تصویر پروفایل</b>
                <small>یک تصویر برای پروفایل خود انتخاب کن.</small>

                <label className="upload-button">
                  <Camera size={15} />
                  انتخاب تصویر
                  <input
                    type="file"
                    accept="image/*"
                    onChange={uploadPhoto}
                  />
                </label>
              </div>
            </div>

            <label className="field-label">نام نمایشی</label>
            <input
              className="profile-input"
              value={profile.name}
              onChange={e => updateProfile('name', e.target.value)}
              placeholder="نام شما"
            />

            <label className="field-label">نام کاربری</label>

            <div className="username-input">
              <span>@</span>
              <input
                value={profile.username}
                onChange={e => updateProfile('username', e.target.value)}
                placeholder="username"
                dir="ltr"
                autoComplete="off"
                spellCheck="false"
              />
            </div>

            <small className="field-hint">
              فقط حروف انگلیسی، عدد و زیرخط مجاز است.
              نام کاربری هنگام ذخیره اصلاح می‌شود.
            </small>

            <label className="field-label">بیوگرافی</label>
            <textarea
              className="profile-input profile-bio"
              value={profile.bio}
              onChange={e => updateProfile('bio', e.target.value)}
              placeholder="کمی درباره خودت بنویس..."
            />

            <label className="field-label">وضعیت</label>
            <input
              className="profile-input"
              value={profile.status}
              onChange={e => updateProfile('status', e.target.value)}
              placeholder="وضعیت فعلی"
            />

            <div className="profile-actions">
              <button className="primary" onClick={saveProfile}>
                <Check size={17} />
                ذخیره تغییرات
              </button>

              {saved && (
                <span className="saved-note">
                  تغییرات با موفقیت ذخیره شد.
                </span>
              )}

              {profileError && (
                <span className="saved-note" style={{ color: '#ff8585' }}>
                  {profileError}
                </span>
              )}
            </div>
          </section>

          <section className="panel profile-preview">
            <div className="panelhead">
              <div>
                <b>پیش‌نمایش پروفایل</b>
                <small>نمایش اطلاعات فعلی</small>
              </div>
            </div>

            <div className="preview-avatar">
              <ProfileAvatar size="settings-avatar" />
            </div>

            <h2>{profile.name || 'نام شما'}</h2>

            <div className="preview-username" dir="ltr">
              @{profile.username || 'username'}
            </div>

            <p>{profile.bio || 'بیوگرافی شما اینجا نمایش داده می‌شود.'}</p>

            <span className="status-chip">
              <i />
              {profile.status || 'بدون وضعیت'}
            </span>

            <div className="preview-foot">SHADOWCHAT PROFILE</div>
          </section>
        </div>
      </div>
    );
  }

  function SettingDetailPage() {
    const item = settingItems.find(x => x.id === settingsPage);
    const DetailIcon = item?.icon || Settings;

    return (
      <div className="content settings-content">
        <SettingsHeader
          title={item?.title || 'تنظیمات'}
          subtitle={item?.desc || 'تنظیمات ShadowChat'}
        />

        <section className="panel setting-detail">
          <div className="setting-detail-icon">
            <DetailIcon size={30} />
          </div>

          <h2>{item?.title}</h2>

          <p>
            صفحهٔ این بخش ساخته شده و تنظیمات تکمیلی آن در مراحل بعدی اضافه می‌شود.
          </p>

          {settingsPage === 'account-management' && (
            <button
              className="account-action"
              onClick={() => openSettingsPage('accounts')}
            >
              <Users size={18} />
              مشاهده حساب‌ها
              <ChevronLeft size={17} />
            </button>
          )}

          {settingsPage === 'points' && (
            <div className="points-preview">
              <small>امتیاز نمایشی فعلی</small>
              <b>۲۵۰</b>
              <span>این مقدار فعلاً آزمایشی است.</span>
            </div>
          )}
        </section>
      </div>
    );
  }

  return (
    <div className="shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="logo">S</div>
          <div>
            <b>SHADOW<span>CHAT</span></b>
            <small>ارتباطی فراتر از پیام</small>
          </div>
        </div>

        <button className="profile profile-open" onClick={openSettings}>
          <ProfileAvatar />
          <div>
            <b>{profile.name || 'آبین'}</b>
            <small>حساب شخصی</small>
          </div>
          <MoreHorizontal size={18} />
        </button>

        <label>منوی اصلی</label>

        {tabs.map(([id, name, I]) => (
          <button
            key={id}
            onClick={() => setActive(id)}
            className={'nav ' + (active === id ? 'active' : '')}
          >
            <I size={19} />
            {name}
            {id === 'chat' && <i />}
          </button>
        ))}

        <label>بخش‌های بیشتر</label>

        <button className="nav">
          <Compass size={19} />
          کاوش
        </button>

        <button className="nav">
          <Users size={19} />
          گروه‌ها و کانال‌ها
        </button>

        <button className="nav" onClick={() => openSettingsPage('security')}>
          <ShieldCheck size={19} />
          امنیت حساب
        </button>

        <div className="help">
          <CircleHelp />
          <b>به راهنمایی نیاز داری؟</b>
          <p>راهنمای ShadowChat همیشه در دسترس است.</p>
          <button>
            مشاهده راهنما <ChevronLeft size={15} />
          </button>
        </div>

        <button className="sidefoot settings-side-button" onClick={openSettings}>
          <Settings size={17} />
          تنظیمات
          <span>نسخه ۱.۰</span>
        </button>
      </aside>

      <main>
        <header>
          <div className="mobilebrand">
            <div className="logo">S</div>
            <b>SHADOW<span>CHAT</span></b>
          </div>

          <div className="crumb">
            فضای کار　‹　<b>{active === 'settings' ? 'تنظیمات' : current[1]}</b>
          </div>

          <div className="tools">
            <button onClick={openSettings} title="تنظیمات">
              <Settings />
            </button>

            <button>
              <Search />
            </button>

            <button className="bell">
              <Bell />
            </button>

            <button className="header-avatar" onClick={openSettings}>
              <ProfileAvatar />
            </button>
          </div>
        </header>

        {active === 'settings' ? (
          settingsPage === 'main' ? (
            <SettingsMain />
          ) : settingsPage === 'accounts' ? (
            <AccountsPage />
          ) : settingsPage === 'edit-profile' ? (
            <EditProfilePage />
          ) : (
            <SettingDetailPage />
          )
        ) : active === 'home' ? (
          <div className="content">
            <section className="welcome">
              <div>
                <small>●　فضای شخصی تو</small>
                <h1>
                  خوش برگشتی، {profile.name || 'آبین'} <em>✦</em>
                </h1>
                <p>اینجا مرکز ارتباطات و دنیای Shadow توست.</p>
              </div>

              <button className="primary" onClick={() => setActive('chat')}>
                <Plus size={18} />
                شروع گفت‌وگوی جدید
              </button>
            </section>

            <section className="hero">
              <div className="hero-copy">
                <small>✦　دنیای تو، یک‌جا</small>
                <h2>با هم، دنیای تازه‌ای<br />می‌سازیم.</h2>
                <p>
                  گفت‌وگو کن، کشف کن، داستان بساز و ایده‌هایت را زنده نگه دار.
                </p>
                <button onClick={() => setActive('chat')}>
                  رفتن به پیام‌ها　<ArrowUpLeft size={16} />
                </button>
              </div>

              <div className="planet">S</div>
              <span className="caption">SHADOW UNIVERSE　 01 / 06</span>
            </section>

            <section className="stats">
              <article>
                <MessageCircle />
                <small>گفت‌وگوها</small>
                <b>۱۲</b>
                <span>فضای ارتباطی</span>
              </article>

              <article>
                <Users />
                <small>گروه‌ها</small>
                <b>۰۴</b>
                <span>همراهان تو</span>
              </article>

              <article>
                <Sparkles />
                <small>امتیاز Shadow</small>
                <b>۲۵۰</b>
                <span>موجودی آزمایشی</span>
              </article>

              <article>
                <ShieldCheck />
                <small>وضعیت حساب</small>
                <b className="green">دمو</b>
                <span>نمایش آزمایشی</span>
              </article>
            </section>

            <section className="columns">
              <article className="panel">
                <div className="panelhead">
                  <div>
                    <b>گفت‌وگوهای اخیر</b>
                    <small>آخرین ارتباطات تو</small>
                  </div>
                  <button onClick={() => setActive('chat')}>
                    همه پیام‌ها ‹
                  </button>
                </div>

                {chats.slice(0, 3).map((c, i) => (
                  <button
                    className="chatrow"
                    key={c[0]}
                    onClick={() => {
                      setSelected(i);
                      setActive('chat');
                    }}
                  >
                    <Avatar color={c[4]}>{c[3]}</Avatar>
                    <div>
                      <b>{c[0]}</b>
                      <small>{c[1]}</small>
                    </div>
                    <time>{c[2]}</time>
                    {c[5] > 0 && <i>{c[5]}</i>}
                  </button>
                ))}
              </article>

              <article className="panel">
                <div className="panelhead">
                  <div>
                    <b>دسترسی سریع</b>
                    <small>یک شروع سریع</small>
                  </div>
                  <MoreHorizontal />
                </div>

                <div className="shortcuts">
                  {tabs.slice(3).map(([id, name, I]) => (
                    <button key={id} onClick={() => setActive(id)}>
                      <I />
                      <b>{name}</b>
                      <small>ورود به بخش</small>
                    </button>
                  ))}
                </div>
              </article>
            </section>

            <footer>
              ✦　ShadowChat فقط یک پیام‌رسان نیست؛ خانه‌ای برای دنیای Shadow است.
            </footer>
          </div>
        ) : active === 'chat' ? (
          <div className="chatpage">
            <aside className="chatlist">
              <h2>پیام‌ها</h2>
              <p>گفت‌وگوهای تو</p>
              <div className="searchbox">
                <Search size={16} />
                جست‌وجو در پیام‌ها
              </div>

              {chats.map((c, i) => (
                <button
                  className={'chatrow ' + (selected === i ? 'picked' : '')}
                  key={c[0]}
                  onClick={() => setSelected(i)}
                >
                  <Avatar color={c[4]}>{c[3]}</Avatar>
                  <div>
                    <b>{c[0]}</b>
                    <small>{c[1]}</small>
                  </div>
                  <time>{c[2]}</time>
                </button>
              ))}
            </aside>

            <section className="window">
              <div className="windowhead">
                <Avatar color={chats[selected][4]}>
                  {chats[selected][3]}
                </Avatar>
                <b>{chats[selected][0]}</b>
                <span>● نمایشی</span>
                <MoreHorizontal />
              </div>

              <div className="empty">
                <MessageCircle size={38} />
                <b>گفت‌وگوی شما اینجاست</b>
                <p>
                  این نسخه فعلاً نمایشی است؛ پیام‌ها هنوز به سرور متصل نیستند.
                </p>
                <small>SHADOWCHAT · PRIVATE SPACE</small>
              </div>

              <div className="compose">
                <Paperclip />
                <input
                  value={message}
                  onChange={e => setMessage(e.target.value)}
                  placeholder="پیامت را بنویس..."
                />
                <Smile />
                <button onClick={() => setMessage('')}>
                  <Send />
                </button>
              </div>
            </section>
          </div>
        ) : (
          <section className="placeholder">
            <div><Icon size={34} /></div>
            <small>SHADOWCHAT MODULE</small>
            <h1>{current[1]}</h1>
            <p>این بخش در مرحلهٔ طراحی رابط کاربری است.</p>
            <button className="primary" onClick={() => setActive('home')}>
              بازگشت به خانه　‹
            </button>
          </section>
        )}
      </main>

      <nav className="mobile-nav">
        {tabs.map(([id, name, I]) => (
          <button
            key={id}
            className={active === id ? 'on' : ''}
            onClick={() => setActive(id)}
          >
            <I size={19} />
            <small>{name}</small>
          </button>
        ))}
      </nav>
    </div>
  );
}
