import { onAuthStateChanged, signInWithPopup, signOut, type User } from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import { CheckCircle2, MessageCircle, Phone } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import {
  AdminSignInModal,
  AdminWorkspaceModal,
  ArticleEditorModal,
  JobEditorModal,
} from './components/AdminModals';
import { ArticleDetailView } from './components/ArticleDetailModal';
import { ContactSection } from './components/ContactSection';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { JobDetailModal } from './components/JobDetailModal';
import { JobsSection } from './components/JobsSection';
import { NewsSection } from './components/NewsSection';
import { ServicesSection } from './components/ServicesSection';
import { SubmitCvModal } from './components/SubmitCvModal';
import { UI_COPY } from './data/translations';
import {
  auth,
  BOOTSTRAPPED_ADMIN_EMAIL,
  db,
  googleProvider,
  handleFirestoreError,
  OperationType,
  testConnection,
  toAdminDocId,
} from './firebase';
import type {
  AdminEntry,
  ArticleItem,
  CvSubmissionEntry,
  IndustryKey,
  JobItem,
  JobOrderEntry,
  Language,
  LevelKey,
  LocationKey,
  PageRoute,
  ServiceType,
  ToastMessage,
} from './types';

const VALID_PAGES: PageRoute[] = ['home', 'about', 'jobs', 'services', 'blog', 'contact'];

function parsePageFromHash(): PageRoute {
  if (typeof window === 'undefined') return 'home';
  const raw = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  if (raw === 'news') return 'blog';
  return VALID_PAGES.includes(raw as PageRoute) ? (raw as PageRoute) : 'home';
}

function makeSafeId(prefix: string): string {
  const rand =
    typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID().replace(/-/g, '').slice(0, 14)
      : Math.random().toString(36).slice(2, 14);
  return `${prefix}_${Date.now().toString(36)}_${rand}`;
}

function CareerTodayApp() {
  const [lang, setLang] = useState<Language>('vi');
  const [activePage, setActivePage] = useState<PageRoute>(parsePageFromHash);
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [signingIn, setSigningIn] = useState(false);

  const [jobs, setJobs] = useState<JobItem[]>([]);
  const [jobsLoading, setJobsLoading] = useState(true);
  const [articles, setArticles] = useState<ArticleItem[]>([]);

  const [admins, setAdmins] = useState<AdminEntry[]>([]);
  const [jobOrders, setJobOrders] = useState<JobOrderEntry[]>([]);
  const [cvSubmissions, setCvSubmissions] = useState<CvSubmissionEntry[]>([]);

  // Filter & selection states
  const [sortBy, setSortBy] = useState<'relevant' | 'newest'>('relevant');
  const [jobKeyword, setJobKeyword] = useState('');
  const [industryFilter, setIndustryFilter] = useState<IndustryKey | 'all'>('all');
  const [locationFilter, setLocationFilter] = useState<LocationKey | 'all'>('all');
  const [selectedService, setSelectedService] = useState<ServiceType>('ess');

  // Modals
  const [submitCvOpen, setSubmitCvOpen] = useState(false);
  const [applyTargetJob, setApplyTargetJob] = useState<JobItem | null>(null);
  const [selectedJob, setSelectedJob] = useState<JobItem | null>(null);
  const [selectedArticle, setSelectedArticle] = useState<ArticleItem | null>(null);

  const [jobEditorOpen, setJobEditorOpen] = useState(false);
  const [editingJob, setEditingJob] = useState<JobItem | null>(null);
  const [articleEditorOpen, setArticleEditorOpen] = useState(false);
  const [editingArticle, setEditingArticle] = useState<ArticleItem | null>(null);
  const [adminSignInOpen, setAdminSignInOpen] = useState(false);
  const [adminWorkspaceOpen, setAdminWorkspaceOpen] = useState(false);
  const [adminWorkspaceTab, setAdminWorkspaceTab] = useState<'orders' | 'cvs' | 'admins'>('orders');

  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const notify = useCallback((message: string) => {
    const id = makeSafeId('toast');
    setToasts((prev) => [...prev, { id, message }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4200);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    const onHashChange = () => {
      setSelectedArticle(null);
      setActivePage(parsePageFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigateTo = useCallback((page: PageRoute, scrollTargetId?: string) => {
    setSelectedArticle(null);
    setActivePage(page);
    if (window.location.hash !== `#${page}`) {
      window.history.pushState(null, '', `#${page}`);
    }
    if (scrollTargetId) {
      window.setTimeout(() => {
        document.getElementById(scrollTargetId)?.scrollIntoView({ behavior: 'smooth' });
      }, 80);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const loadPublicCatalog = useCallback(async () => {
    setJobsLoading(true);
    try {
      const jobsQuery = query(
        collection(db, 'jobs'),
        orderBy('createdAt', 'desc'),
        limit(50)
      );
      const jobsSnap = await getDocs(jobsQuery);
      const list: JobItem[] = jobsSnap.docs.map((d) => {
        const data = d.data();
        return {
          id: d.id,
          title: String(data.title ?? ''),
          titleEn: data.titleEn ? String(data.titleEn) : undefined,
          industry: data.industry as IndustryKey,
          level: data.level as LevelKey,
          location: data.location as LocationKey,
          salary: String(data.salary ?? ''),
          salaryEn: data.salaryEn ? String(data.salaryEn) : undefined,
          posted: String(data.posted ?? ''),
          postedEn: data.postedEn ? String(data.postedEn) : undefined,
          desc: String(data.desc ?? ''),
          descEn: data.descEn ? String(data.descEn) : undefined,
          isHot: Boolean(data.isHot),
          authorUid: data.authorUid ? String(data.authorUid) : undefined,
        };
      });
      setJobs(list);
    } catch (error) {
      setJobs([]);
      try {
        handleFirestoreError(error, OperationType.LIST, 'jobs');
      } catch {
        // Resilient empty state while diagnostic error is logged
      }
    } finally {
      setJobsLoading(false);
    }

    try {
      const newsQuery = query(
        collection(db, 'news'),
        orderBy('createdAt', 'desc'),
        limit(30)
      );
      const newsSnap = await getDocs(newsQuery);
      const list: ArticleItem[] = newsSnap.docs.map((d) => {
        const data = d.data();
        return {
          id: d.id,
          title: String(data.title ?? ''),
          titleEn: data.titleEn ? String(data.titleEn) : undefined,
          category: data.category,
          summary: String(data.summary ?? ''),
          summaryEn: data.summaryEn ? String(data.summaryEn) : undefined,
          content: String(data.content ?? ''),
          contentEn: data.contentEn ? String(data.contentEn) : undefined,
          imageUrl: data.imageUrl ? String(data.imageUrl) : undefined,
          publishedDate: String(data.publishedDate ?? ''),
          metaTitle: data.metaTitle ? String(data.metaTitle) : undefined,
          metaDescription: data.metaDescription ? String(data.metaDescription) : undefined,
          metaKeywords: data.metaKeywords ? String(data.metaKeywords) : undefined,
          authorUid: data.authorUid ? String(data.authorUid) : undefined,
        };
      });
      setArticles(list);
    } catch (error) {
      setArticles([]);
      try {
        handleFirestoreError(error, OperationType.LIST, 'news');
      } catch {
        // Resilient empty state while diagnostic error is logged
      }
    }
  }, []);

  const loadAdminWorkspaceData = useCallback(async () => {
    try {
      const adminsSnap = await getDocs(query(collection(db, 'admins'), limit(50)));
      setAdmins(
        adminsSnap.docs.map((d) => ({
          id: d.id,
          email: String(d.data().email ?? ''),
          name: d.data().name ? String(d.data().name) : undefined,
          addedByUid: String(d.data().addedByUid ?? ''),
        }))
      );
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, 'admins');
    }

    try {
      const ordersSnap = await getDocs(
        query(collection(db, 'jobOrders'), orderBy('createdAt', 'desc'), limit(50))
      );
      setJobOrders(
        ordersSnap.docs.map((d) => ({
          id: d.id,
          companyName: String(d.data().companyName ?? ''),
          contactPerson: String(d.data().contactPerson ?? ''),
          phone: String(d.data().phone ?? ''),
          email: d.data().email ? String(d.data().email) : undefined,
          serviceType: d.data().serviceType as ServiceType,
          positionAndHeadcount: String(d.data().positionAndHeadcount ?? ''),
          notes: d.data().notes ? String(d.data().notes) : undefined,
          status: d.data().status as JobOrderEntry['status'],
        }))
      );
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, 'jobOrders');
    }

    try {
      const cvsSnap = await getDocs(
        query(collection(db, 'cvSubmissions'), orderBy('createdAt', 'desc'), limit(50))
      );
      setCvSubmissions(
        cvsSnap.docs.map((d) => ({
          id: d.id,
          fullName: String(d.data().fullName ?? ''),
          phone: String(d.data().phone ?? ''),
          email: String(d.data().email ?? ''),
          industry: String(d.data().industry ?? ''),
          jobId: d.data().jobId ? String(d.data().jobId) : undefined,
          jobTitle: d.data().jobTitle ? String(d.data().jobTitle) : undefined,
          portfolioUrl: d.data().portfolioUrl ? String(d.data().portfolioUrl) : undefined,
          note: d.data().note ? String(d.data().note) : undefined,
          cvFileName: d.data().cvFileName ? String(d.data().cvFileName) : undefined,
          status: d.data().status as CvSubmissionEntry['status'],
        }))
      );
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, 'cvSubmissions');
    }
  }, []);

  useEffect(() => {
    void testConnection();
    void loadPublicCatalog();
  }, [loadPublicCatalog]);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      if (!currentUser || !currentUser.email || !currentUser.emailVerified) {
        setIsAdmin(false);
        setAdmins([]);
        setJobOrders([]);
        setCvSubmissions([]);
        return;
      }

      const normalizedEmail = currentUser.email.trim().toLowerCase();
      let authorized = normalizedEmail === BOOTSTRAPPED_ADMIN_EMAIL;

      if (!authorized) {
        try {
          const adminDocRef = doc(db, 'admins', toAdminDocId(normalizedEmail));
          const snap = await getDoc(adminDocRef);
          authorized = snap.exists();
        } catch {
          authorized = false;
        }
      }

      setIsAdmin(authorized);
      if (authorized) {
        setAdminSignInOpen(false);
        void loadAdminWorkspaceData();
      }
    });
    return unsubscribe;
  }, [loadAdminWorkspaceData]);

  const handleGoogleSignIn = async () => {
    setSigningIn(true);
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const email = result.user.email?.toLowerCase() ?? '';
      const isBootstrap = email === BOOTSTRAPPED_ADMIN_EMAIL;
      let inRegistry = false;
      if (!isBootstrap && email) {
        try {
          const snap = await getDoc(doc(db, 'admins', toAdminDocId(email)));
          inRegistry = snap.exists();
        } catch {
          inRegistry = false;
        }
      }
      if (!isBootstrap && !inRegistry) {
        await signOut(auth);
        notify(
          lang === 'vi'
            ? 'Tài khoản này chưa được cấp quyền Quản trị viên CareerToday.'
            : 'This account is not authorized as a CareerToday administrator.'
        );
      } else {
        notify(
          lang === 'vi' ? 'Đăng nhập Quản trị viên thành công.' : 'Signed in as Administrator.'
        );
      }
    } catch {
      notify(
        lang === 'vi' ? 'Đăng nhập bị hủy hoặc thất bại.' : 'Sign-in was canceled or failed.'
      );
    } finally {
      setSigningIn(false);
    }
  };

  const handleAdminSignOut = async () => {
    await signOut(auth);
    setAdminWorkspaceOpen(false);
    notify(lang === 'vi' ? 'Đã đăng xuất.' : 'Signed out.');
  };

  const handleSaveJob = async (
    data: Omit<JobItem, 'id' | 'authorUid' | 'isSample'>,
    existingId?: string
  ) => {
    const uid = auth.currentUser?.uid;
    if (!uid) return;
    if (existingId) {
      try {
        await updateDoc(doc(db, 'jobs', existingId), {
          ...data,
          updatedAt: serverTimestamp(),
        });
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, `jobs/${existingId}`);
      }
      notify(lang === 'vi' ? 'Đã cập nhật tin tuyển dụng.' : 'Job posting updated.');
    } else {
      const newId = makeSafeId('job');
      try {
        await setDoc(doc(db, 'jobs', newId), {
          ...data,
          authorUid: uid,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      } catch (error) {
        handleFirestoreError(error, OperationType.CREATE, `jobs/${newId}`);
      }
      notify(lang === 'vi' ? 'Đã đăng tin tuyển dụng mới.' : 'New job posted.');
    }
    await loadPublicCatalog();
  };

  const handleDeleteJob = async (job: JobItem) => {
    try {
      await deleteDoc(doc(db, 'jobs', job.id));
      setSelectedJob(null);
      notify(lang === 'vi' ? 'Đã xóa tin tuyển dụng.' : 'Job deleted.');
      await loadPublicCatalog();
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `jobs/${job.id}`);
    }
  };

  const handleSaveArticle = async (
    data: Omit<ArticleItem, 'id' | 'authorUid' | 'isSample'>,
    existingId?: string
  ) => {
    const uid = auth.currentUser?.uid;
    if (!uid) return;
    if (existingId) {
      try {
        await updateDoc(doc(db, 'news', existingId), {
          ...data,
          updatedAt: serverTimestamp(),
        });
        setSelectedArticle((prev) =>
          prev && prev.id === existingId ? { ...prev, ...data } : prev
        );
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, `news/${existingId}`);
      }
      notify(lang === 'vi' ? 'Đã cập nhật bài viết.' : 'Article updated.');
    } else {
      const newId = makeSafeId('news');
      try {
        await setDoc(doc(db, 'news', newId), {
          ...data,
          authorUid: uid,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      } catch (error) {
        handleFirestoreError(error, OperationType.CREATE, `news/${newId}`);
      }
      notify(lang === 'vi' ? 'Đã xuất bản bài viết mới.' : 'Article published.');
    }
    await loadPublicCatalog();
  };

  const handleDeleteArticle = async (article: ArticleItem) => {
    try {
      await deleteDoc(doc(db, 'news', article.id));
      setSelectedArticle(null);
      notify(lang === 'vi' ? 'Đã xóa bài viết.' : 'Article deleted.');
      await loadPublicCatalog();
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `news/${article.id}`);
    }
  };

  const handleSubmitJobOrder = async (payload: {
    companyName: string;
    contactPerson: string;
    phone: string;
    email: string;
    serviceType: ServiceType;
    positionAndHeadcount: string;
    notes: string;
  }) => {
    const id = makeSafeId('order');
    try {
      await setDoc(doc(db, 'jobOrders', id), {
        companyName: payload.companyName.slice(0, 160),
        contactPerson: payload.contactPerson.slice(0, 140),
        phone: payload.phone.slice(0, 30),
        email: payload.email.slice(0, 180),
        serviceType: payload.serviceType,
        positionAndHeadcount: payload.positionAndHeadcount.slice(0, 200),
        notes: payload.notes.slice(0, 2000),
        status: 'new',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      notify(
        lang === 'vi'
          ? 'Đã gửi yêu cầu tư vấn tuyển dụng.'
          : 'Consultation request submitted.'
      );
      if (isAdmin) void loadAdminWorkspaceData();
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, `jobOrders/${id}`);
    }
  };

  const handleSubmitCv = async (payload: {
    fullName: string;
    phone: string;
    email: string;
    industry: string;
    jobId: string;
    jobTitle: string;
    portfolioUrl: string;
    note: string;
    cvFileName: string;
  }) => {
    const id = makeSafeId('cv');
    try {
      await setDoc(doc(db, 'cvSubmissions', id), {
        fullName: payload.fullName.slice(0, 140),
        phone: payload.phone.slice(0, 30),
        email: payload.email.slice(0, 180),
        industry: payload.industry.slice(0, 80),
        jobId: payload.jobId.slice(0, 128),
        jobTitle: payload.jobTitle.slice(0, 180),
        portfolioUrl: payload.portfolioUrl.slice(0, 400),
        note: payload.note.slice(0, 2000),
        cvFileName: payload.cvFileName.slice(0, 200),
        status: 'new',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      notify(
        lang === 'vi' ? 'Đã gửi hồ sơ ứng viên.' : 'Candidate profile submitted.'
      );
      if (isAdmin) void loadAdminWorkspaceData();
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, `cvSubmissions/${id}`);
    }
  };

  const handleAddAdmin = async (email: string, name: string) => {
    const uid = auth.currentUser?.uid;
    if (!uid) return;
    const id = toAdminDocId(email);
    try {
      await setDoc(doc(db, 'admins', id), {
        email,
        name: name.slice(0, 120),
        addedByUid: uid,
        createdAt: serverTimestamp(),
      });
      notify(lang === 'vi' ? `Đã cấp quyền cho ${email}.` : `Added admin ${email}.`);
      await loadAdminWorkspaceData();
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, `admins/${id}`);
    }
  };

  const handleRemoveAdmin = async (admin: AdminEntry) => {
    try {
      await deleteDoc(doc(db, 'admins', admin.id));
      notify(lang === 'vi' ? `Đã gỡ quyền ${admin.email}.` : `Removed ${admin.email}.`);
      await loadAdminWorkspaceData();
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `admins/${admin.id}`);
    }
  };

  const handleUpdateOrderStatus = async (orderId: string, status: JobOrderEntry['status']) => {
    try {
      await updateDoc(doc(db, 'jobOrders', orderId), {
        status,
        updatedAt: serverTimestamp(),
      });
      setJobOrders((prev) => prev.map((o) => (o.id === orderId ? { ...o, status } : o)));
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `jobOrders/${orderId}`);
    }
  };

  const handleUpdateCvStatus = async (cvId: string, status: CvSubmissionEntry['status']) => {
    try {
      await updateDoc(doc(db, 'cvSubmissions', cvId), {
        status,
        updatedAt: serverTimestamp(),
      });
      setCvSubmissions((prev) => prev.map((c) => (c.id === cvId ? { ...c, status } : c)));
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `cvSubmissions/${cvId}`);
    }
  };

  const handleDeleteOrder = async (orderId: string) => {
    try {
      await deleteDoc(doc(db, 'jobOrders', orderId));
      setJobOrders((prev) => prev.filter((o) => o.id !== orderId));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `jobOrders/${orderId}`);
    }
  };

  const handleDeleteCv = async (cvId: string) => {
    try {
      await deleteDoc(doc(db, 'cvSubmissions', cvId));
      setCvSubmissions((prev) => prev.filter((c) => c.id !== cvId));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `cvSubmissions/${cvId}`);
    }
  };

  const scrollToServiceOrder = (serviceId: ServiceType) => {
    setSelectedService(serviceId);
    navigateTo('contact', 'job-order-form');
  };

  const openAdminWorkspace = (initialTab: 'orders' | 'cvs' | 'admins' = 'orders') => {
    setAdminWorkspaceTab(initialTab);
    setAdminWorkspaceOpen(true);
  };

  const pendingIntakeCount =
    jobOrders.filter((o) => o.status === 'new').length +
    cvSubmissions.filter((c) => c.status === 'new').length;

  const copy = UI_COPY[lang];

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <Header
        lang={lang}
        activePage={activePage}
        onNavigate={(page) => navigateTo(page)}
        onChangeLang={setLang}
        onOpenSubmitCv={() => {
          setApplyTargetJob(null);
          setSubmitCvOpen(true);
        }}
        isAdmin={isAdmin}
        adminEmail={user?.email ?? ''}
        pendingIntakeCount={pendingIntakeCount}
        onAdminSignInClick={() => setAdminSignInOpen(true)}
        onAdminSignOut={handleAdminSignOut}
        onOpenNewJob={() => {
          setEditingJob(null);
          setJobEditorOpen(true);
        }}
        onOpenNewArticle={() => {
          setEditingArticle(null);
          setArticleEditorOpen(true);
        }}
        onOpenAdminWorkspace={openAdminWorkspace}
      />

      <main className="flex-1">
        {selectedArticle ? (
          <ArticleDetailView
            article={selectedArticle}
            allArticles={articles}
            latestJobs={jobs}
            lang={lang}
            onBack={() => setSelectedArticle(null)}
            onSelectArticle={(art) => setSelectedArticle(art)}
            onSelectJob={(job) => setSelectedJob(job)}
            onViewAllJobs={() => navigateTo('jobs')}
            onViewAllNews={() => navigateTo('blog')}
            isAdmin={isAdmin}
            onEditArticle={(art) => {
              setEditingArticle(art);
              setArticleEditorOpen(true);
            }}
            onDeleteArticle={handleDeleteArticle}
          />
        ) : (
          <>
            {activePage === 'home' && (
          <>
            <HeroSection
              lang={lang}
              onQuickFilterJobs={(kw, ind, loc) => {
                setJobKeyword(kw);
                setIndustryFilter(ind);
                setLocationFilter(loc);
                navigateTo('jobs');
              }}
              onExploreJobs={() => navigateTo('jobs')}
              onRequestJobOrder={() => navigateTo('contact', 'job-order-form')}
            />

            <ServicesSection
              lang={lang}
              onSelectService={scrollToServiceOrder}
              onViewServicesPage={() => navigateTo('services')}
            />

            <JobsSection
              lang={lang}
              jobs={jobs}
              loading={jobsLoading}
              sortBy={sortBy}
              onSortChange={setSortBy}
              keyword={jobKeyword}
              industryFilter={industryFilter}
              locationFilter={locationFilter}
              onViewAllJobs={() => navigateTo('jobs')}
              onResetFilters={() => {
                setJobKeyword('');
                setIndustryFilter('all');
                setLocationFilter('all');
              }}
              onSelectJob={(job) => setSelectedJob(job)}
              onOpenSubmitCv={() => {
                setApplyTargetJob(null);
                setSubmitCvOpen(true);
              }}
              isAdmin={isAdmin}
              onOpenNewJob={() => {
                setEditingJob(null);
                setJobEditorOpen(true);
              }}
              onEditJob={(job) => {
                setEditingJob(job);
                setJobEditorOpen(true);
              }}
              onDeleteJob={handleDeleteJob}
            />

            <AboutSection lang={lang} />

            <NewsSection
              lang={lang}
              articles={articles}
              onSelectArticle={(art) => setSelectedArticle(art)}
              onViewAllNews={() => navigateTo('blog')}
              isAdmin={isAdmin}
              onOpenNewArticle={() => {
                setEditingArticle(null);
                setArticleEditorOpen(true);
              }}
              onEditArticle={(art) => {
                setEditingArticle(art);
                setArticleEditorOpen(true);
              }}
              onDeleteArticle={handleDeleteArticle}
            />

            <ContactSection
              lang={lang}
              variant="home"
              onOpenJobOrderPage={() => navigateTo('contact', 'job-order-form')}
              selectedService={selectedService}
              onSelectService={setSelectedService}
              onSubmitJobOrder={handleSubmitJobOrder}
            />
          </>
        )}

        {activePage === 'about' && <AboutSection lang={lang} />}

        {activePage === 'jobs' && (
          <JobsSection
            lang={lang}
            jobs={jobs}
            loading={jobsLoading}
            sortBy={sortBy}
            onSortChange={setSortBy}
            keyword={jobKeyword}
            industryFilter={industryFilter}
            locationFilter={locationFilter}
            onKeywordChange={setJobKeyword}
            onIndustryChange={setIndustryFilter}
            onLocationChange={setLocationFilter}
            showInlineSearch
            onResetFilters={() => {
              setJobKeyword('');
              setIndustryFilter('all');
              setLocationFilter('all');
            }}
            onSelectJob={(job) => setSelectedJob(job)}
            onOpenSubmitCv={() => {
              setApplyTargetJob(null);
              setSubmitCvOpen(true);
            }}
            isAdmin={isAdmin}
            onOpenNewJob={() => {
              setEditingJob(null);
              setJobEditorOpen(true);
            }}
            onEditJob={(job) => {
              setEditingJob(job);
              setJobEditorOpen(true);
            }}
            onDeleteJob={handleDeleteJob}
          />
        )}

        {activePage === 'services' && (
          <ServicesSection
            lang={lang}
            onSelectService={scrollToServiceOrder}
            showAllDetails
          />
        )}

        {activePage === 'blog' && (
          <NewsSection
            lang={lang}
            articles={articles}
            onSelectArticle={(art) => setSelectedArticle(art)}
            isAdmin={isAdmin}
            onOpenNewArticle={() => {
              setEditingArticle(null);
              setArticleEditorOpen(true);
            }}
            onEditArticle={(art) => {
              setEditingArticle(art);
              setArticleEditorOpen(true);
            }}
            onDeleteArticle={handleDeleteArticle}
          />
        )}

        {activePage === 'contact' && (
          <ContactSection
            lang={lang}
            variant="contact"
            selectedService={selectedService}
            onSelectService={setSelectedService}
            onSubmitJobOrder={handleSubmitJobOrder}
          />
        )}
          </>
        )}
      </main>

      <Footer
        lang={lang}
        isAdmin={isAdmin}
        signingIn={signingIn}
        onNavigate={(page) => navigateTo(page)}
        onAdminSignInClick={() => setAdminSignInOpen(true)}
        onAdminSignOut={handleAdminSignOut}
        onOpenAdminWorkspace={() => openAdminWorkspace('orders')}
        onSelectService={scrollToServiceOrder}
        onOpenSubmitCv={() => {
          setApplyTargetJob(null);
          setSubmitCvOpen(true);
        }}
        onShowJobs={() => navigateTo('jobs')}
        onShowInterviewTips={() => navigateTo('blog')}
      />

      {/* Floating Quick Chat & Hotline */}
      <div className="fixed bottom-5 right-5 z-40 hidden sm:flex flex-col items-end gap-2.5">
        <a
          href="https://www.facebook.com/CareerTodayVn?locale=vi_VN"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-[#1877F2] hover:bg-blue-700 text-white px-4 py-2.5 rounded-full shadow-lg transition-transform hover:scale-105 text-xs font-bold whitespace-nowrap"
        >
          <MessageCircle className="w-4 h-4" />
          <span>{lang === 'vi' ? 'Chat nhanh' : 'Quick Chat'}</span>
        </a>

        <a
          href="tel:+84877699759"
          className="inline-flex items-center gap-2 bg-[#D71920] hover:bg-[#B31218] text-white px-4 py-3 rounded-full shadow-lg transition-transform hover:scale-105 text-xs font-extrabold whitespace-nowrap tabular-nums"
        >
          <Phone className="w-4 h-4" />
          <span>+84 877 699 759</span>
        </a>
      </div>

      {/* Modals */}
      <SubmitCvModal
        isOpen={submitCvOpen}
        onClose={() => {
          setSubmitCvOpen(false);
          setApplyTargetJob(null);
        }}
        lang={lang}
        targetJob={applyTargetJob}
        onSubmitCv={handleSubmitCv}
      />

      <JobDetailModal
        job={selectedJob}
        onClose={() => setSelectedJob(null)}
        lang={lang}
        onApplyJob={(job) => {
          setApplyTargetJob(job);
          setSubmitCvOpen(true);
        }}
        isAdmin={isAdmin}
        onEditJob={(job) => {
          setEditingJob(job);
          setJobEditorOpen(true);
        }}
        onDeleteJob={handleDeleteJob}
      />

      <JobEditorModal
        isOpen={isAdmin && jobEditorOpen}
        onClose={() => {
          setJobEditorOpen(false);
          setEditingJob(null);
        }}
        lang={lang}
        initialJob={editingJob}
        onSave={handleSaveJob}
      />

      <ArticleEditorModal
        isOpen={isAdmin && articleEditorOpen}
        onClose={() => {
          setArticleEditorOpen(false);
          setEditingArticle(null);
        }}
        lang={lang}
        initialArticle={editingArticle}
        onSave={handleSaveArticle}
      />

      <AdminSignInModal
        isOpen={!isAdmin && adminSignInOpen}
        onClose={() => setAdminSignInOpen(false)}
        lang={lang}
        signingIn={signingIn}
        onSignIn={handleGoogleSignIn}
      />

      <AdminWorkspaceModal
        isOpen={isAdmin && adminWorkspaceOpen}
        onClose={() => setAdminWorkspaceOpen(false)}
        lang={lang}
        initialTab={adminWorkspaceTab}
        currentUserEmail={user?.email ?? ''}
        admins={admins}
        jobOrders={jobOrders}
        cvSubmissions={cvSubmissions}
        onAddAdmin={handleAddAdmin}
        onRemoveAdmin={handleRemoveAdmin}
        onUpdateOrderStatus={handleUpdateOrderStatus}
        onUpdateCvStatus={handleUpdateCvStatus}
        onDeleteOrder={handleDeleteOrder}
        onDeleteCv={handleDeleteCv}
      />

      {/* Toast Notifications */}
      <div className="fixed top-24 right-5 z-50 space-y-2 pointer-events-none">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className="bg-slate-900 text-white border border-slate-700 px-4 py-3 rounded-xl shadow-xl text-xs sm:text-sm font-semibold flex items-center gap-2.5 pointer-events-auto"
          >
            <CheckCircle2 className="w-4 h-4 text-[#D71920] shrink-0" />
            <span>{toast.message}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <CareerTodayApp />
    </ErrorBoundary>
  );
}
