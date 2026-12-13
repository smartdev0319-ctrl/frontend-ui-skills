import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  Alert,
  Badge,
  Button,
  Card,
  Checkbox,
  Container,
  Divider,
  Group,
  MantineProvider,
  Modal,
  NumberInput,
  Progress,
  Radio,
  SegmentedControl,
  Select,
  Slider,
  Stack,
  Switch,
  Tabs,
  Text,
  TextInput,
  Textarea,
  ThemeIcon,
  Title,
} from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import {
  IconActivity,
  IconAdjustmentsHorizontal,
  IconAlertCircle,
  IconArrowDownRight,
  IconArrowUpRight,
  IconBell,
  IconBox,
  IconChartBar,
  IconCheck,
  IconChevronDown,
  IconCirclePlus,
  IconCommand,
  IconComponents,
  IconDots,
  IconDownload,
  IconLayoutDashboard,
  IconSearch,
  IconSettings,
  IconSparkles,
  IconUsers,
} from '@tabler/icons-react';
import { WorkspacePages } from './pages.jsx';
import '@mantine/core/styles.css';
import './styles.css';

const navigation = [
  { label: 'Overview', icon: IconLayoutDashboard },
  { label: 'Components', icon: IconComponents },
  { label: 'Analytics', icon: IconChartBar },
  { label: 'Team', icon: IconUsers },
  { label: 'Settings', icon: IconSettings },
];

const componentSections = [
  { id: 'buttons', label: 'Buttons', count: '04' },
  { id: 'inputs', label: 'Inputs', count: '05' },
  { id: 'selection', label: 'Selection', count: '04' },
  { id: 'feedback', label: 'Feedback', count: '03' },
  { id: 'data-display', label: 'Data display', count: '04' },
];

function SectionHeading({ eyebrow, title, description, id }) {
  return (
    <div className="section-heading" id={id}>
      <div>
        <Text className="eyebrow">{eyebrow}</Text>
        <Title order={2}>{title}</Title>
      </div>
      <Text className="section-description">{description}</Text>
    </div>
  );
}

function ComponentCard({ title, meta, children, className = '' }) {
  return (
    <Card className={`component-card ${className}`} radius="lg" padding="lg">
      <Group justify="space-between" mb="lg" align="flex-start">
        <div>
          <Text fw={650} size="sm">{title}</Text>
          <Text className="card-meta">{meta}</Text>
        </div>
        <Button
          variant="subtle"
          color="gray"
          size="compact-xs"
          aria-label={`More options for ${title}`}
        >
          <IconDots size={18} />
        </Button>
      </Group>
      {children}
    </Card>
  );
}

function PagePreloader({ page }) {
  const destination = navigation.find((item) => item.label === page) || navigation[1];
  const DestinationIcon = destination.icon;

  return (
    <div className="page-preloader" role="status" aria-live="polite">
      <div className="preloader-card">
        <div className="preloader-emblem" aria-hidden="true">
          <span className="preloader-orbit orbit-outer"><i /></span>
          <span className="preloader-orbit orbit-inner"><i /></span>
          <span className="preloader-mark"><IconCommand size={25} stroke={2} /></span>
          <span className="preloader-page-icon"><DestinationIcon size={16} stroke={1.8} /></span>
        </div>
        <Text className="preloader-kicker">CONTROL ROOM <span /> WORKSPACE</Text>
        <Title order={2}>Preparing {page}</Title>
        <Text className="preloader-description">
          Bringing everything together for you.
        </Text>
        <div className="preloader-progress" aria-hidden="true">
          <span />
        </div>
        <div className="preloader-footnote">
          <span />
          Just a moment
        </div>
      </div>
    </div>
  );
}

function App() {
  const [query, setQuery] = useState('');
  const [description, setDescription] = useState('');
  const [volume, setVolume] = useState(68);
  const [activeTab, setActiveTab] = useState('preview');
  const [activePage, setActivePage] = useState('Components');
  const [loadingPage, setLoadingPage] = useState('Components');
  const [isPageLoading, setIsPageLoading] = useState(true);
  const [dialogType, setDialogType] = useState('component');
  const [opened, { open, close }] = useDisclosure(false);
  const navigationTimer = useRef(null);
  const normalizedQuery = query.trim().toLowerCase();
  const isVisible = (labels) =>
    !normalizedQuery || labels.some((label) => label.includes(normalizedQuery));
  useEffect(() => {
    const initialTimer = window.setTimeout(() => setIsPageLoading(false), 760);
    return () => {
      window.clearTimeout(initialTimer);
      if (navigationTimer.current !== null) {
        window.clearTimeout(navigationTimer.current);
      }
    };
  }, []);
  const navigateToPage = (page) => {
    if (page === activePage || isPageLoading) return;
    setLoadingPage(page);
    setIsPageLoading(true);
    navigationTimer.current = window.setTimeout(() => {
      setActivePage(page);
      setIsPageLoading(false);
      navigationTimer.current = null;
    }, 720);
  };
  const openComponentRequest = () => {
    setDialogType('component');
    open();
  };
  const openInviteDialog = () => {
    setDialogType('invite');
    open();
  };

  return (
    <MantineProvider
      theme={{
        primaryColor: 'violet',
        fontFamily: 'Inter, ui-sans-serif, system-ui, -apple-system, sans-serif',
        defaultRadius: 'md',
        colors: {
          violet: [
            '#f5f1ff',
            '#e9e1ff',
            '#d1c2ff',
            '#b69cff',
            '#9c79ff',
            '#885fff',
            '#7c4dff',
            '#6b3de8',
            '#5a32c7',
            '#4928a5',
          ],
        },
      }}
    >
      <div className="app-shell">
        <aside className="sidebar">
          <a className="brand" href="#top" aria-label="Control Room home">
            <span className="brand-mark"><IconCommand size={19} stroke={2.2} /></span>
            <span>control<span className="brand-light">room</span></span>
            <span className="brand-version">v1.0</span>
          </a>

          <div className="workspace-picker">
            <div className="workspace-avatar">S</div>
            <div className="workspace-copy">
              <Text fw={600} size="sm">Studio workspace</Text>
              <Text size="xs" c="dimmed">Free plan</Text>
            </div>
            <IconChevronDown className="workspace-chevron" size={15} />
          </div>

          <Text className="nav-label">WORKSPACE</Text>
          <nav className="side-nav" aria-label="Main navigation">
            {navigation.map(({ label, icon: Icon }) => (
              <a
                className={`nav-item${activePage === label ? ' active' : ''}`}
                href={`#${label.toLowerCase()}`}
                key={label}
                onClick={(event) => {
                  event.preventDefault();
                  navigateToPage(label);
                }}
                aria-current={activePage === label ? 'page' : undefined}
              >
                <Icon size={18} stroke={1.8} />
                <span>{label}</span>
                {activePage === label && <span className="nav-indicator" />}
              </a>
            ))}
          </nav>

          <div className="sidebar-bottom">
            <div className="upgrade-card">
              <ThemeIcon size={32} radius="md" color="violet" variant="light">
                <IconSparkles size={17} />
              </ThemeIcon>
              <Text fw={600} size="sm" mt="sm">Make it yours</Text>
              <Text size="xs" c="dimmed" mt={4} lh={1.5}>
                Explore the building blocks for your next great interface.
              </Text>
              <Button variant="light" color="violet" size="xs" fullWidth mt="md">
                Explore library
              </Button>
            </div>
            <a className="profile-link" href="#">
              <div className="profile-avatar">JD</div>
              <div className="profile-copy">
                <Text fw={600} size="sm">Jamie Dawson</Text>
                <Text size="xs" c="dimmed">jamie@studio.co</Text>
              </div>
              <IconDots size={19} />
            </a>
          </div>
        </aside>

        <main className="main-content" id="top">
          <header className="topbar">
            <div className="breadcrumbs">
              <span>Workspace</span>
              <span className="breadcrumb-separator">/</span>
              <strong>{activePage}</strong>
            </div>
            <Group gap="sm">
              <Button
                className="topbar-icon"
                variant="subtle"
                color="gray"
                aria-label="Notifications"
              >
                <IconBell size={18} />
                <span className="notification-dot" />
              </Button>
              <div className="topbar-divider" />
              <Button
                variant="default"
                leftSection={<IconCirclePlus size={16} />}
                size="sm"
                onClick={openInviteDialog}
              >
                Invite team
              </Button>
            </Group>
          </header>

          {activePage === 'Components' ? (
          <Container className="page-container" size="xl">
            <section className="page-intro">
              <div className="intro-copy">
                <div className="intro-kicker">
                  <span className="kicker-sparkle"><IconSparkles size={14} /></span>
                  YOUR UI, AT A GLANCE
                </div>
                <Title order={1}>Component library</Title>
                <Text className="intro-description">
                  Everything you need to build a thoughtful interface, all in one place.
                  Try the controls, make them yours.
                </Text>
              </div>
              <Group className="intro-actions" gap="sm">
                <Button
                  variant="default"
                  leftSection={<IconDownload size={16} />}
                  size="sm"
                  onClick={() => window.print()}
                >
                  Export
                </Button>
                <Button
                  leftSection={<IconCirclePlus size={16} />}
                  size="sm"
                  onClick={openComponentRequest}
                >
                  Add component
                </Button>
              </Group>
            </section>

            <section className="stats-grid" aria-label="Library summary">
              <Card className="stat-card" radius="lg" padding="md">
                <div className="stat-icon purple"><IconBox size={18} /></div>
                <div className="stat-content">
                  <Text className="stat-label">Total components</Text>
                  <Group align="baseline" gap={8}>
                    <Text className="stat-value">24</Text>
                    <Text className="stat-note positive"><IconArrowUpRight size={14} /> 4 new</Text>
                  </Group>
                </div>
                <div className="stat-sparkline spark-purple" aria-hidden="true">
                  <i /><i /><i /><i /><i /><i /><i />
                </div>
              </Card>
              <Card className="stat-card" radius="lg" padding="md">
                <div className="stat-icon green"><IconCheck size={18} /></div>
                <div className="stat-content">
                  <Text className="stat-label">Ready to use</Text>
                  <Group align="baseline" gap={8}>
                    <Text className="stat-value">18</Text>
                    <Text className="stat-note">75% of library</Text>
                  </Group>
                </div>
                <div className="stat-mini-progress"><span /></div>
              </Card>
              <Card className="stat-card" radius="lg" padding="md">
                <div className="stat-icon blue"><IconActivity size={18} /></div>
                <div className="stat-content">
                  <Text className="stat-label">Used this week</Text>
                  <Group align="baseline" gap={8}>
                    <Text className="stat-value">1.2k</Text>
                    <Text className="stat-note positive"><IconArrowUpRight size={14} /> 12.8%</Text>
                  </Group>
                </div>
                <div className="stat-sparkline spark-blue" aria-hidden="true">
                  <i /><i /><i /><i /><i /><i /><i />
                </div>
              </Card>
              <Card className="stat-card" radius="lg" padding="md">
                <div className="stat-icon orange"><IconAdjustmentsHorizontal size={18} /></div>
                <div className="stat-content">
                  <Text className="stat-label">Needs attention</Text>
                  <Group align="baseline" gap={8}>
                    <Text className="stat-value">02</Text>
                    <Text className="stat-note muted">Review suggested</Text>
                  </Group>
                </div>
                <IconArrowDownRight className="stat-attention-icon" size={22} />
              </Card>
            </section>

            <section className="library-toolbar">
              <div className="section-tabs" aria-label="Component categories">
                {componentSections.map((section) => (
                  <a
                    className="section-tab"
                    href={`#${section.id}`}
                    key={section.id}
                  >
                    {section.label}
                    <span>{section.count}</span>
                  </a>
                ))}
              </div>
              <TextInput
                className="search-input"
                placeholder="Search components..."
                leftSection={<IconSearch size={16} />}
                rightSection={<kbd>⌘ K</kbd>}
                value={query}
                onChange={(event) => setQuery(event.currentTarget.value)}
                aria-label="Search component examples"
              />
            </section>

            <div className="component-sections">
              {isVisible(['buttons', 'button', 'actions']) && (
                <section className="component-section">
                  <SectionHeading
                    id="buttons"
                    eyebrow="01 — ACTIONS"
                    title="Buttons"
                    description="Clear, consistent actions that help people move forward."
                  />
                  <div className="card-grid">
                    <ComponentCard title="Button variants" meta="Solid · Light · Outline · Subtle">
                      <Stack gap="sm">
                        <Group gap="sm" wrap="wrap">
                          <Button size="sm">Primary action</Button>
                          <Button variant="light" size="sm">Secondary</Button>
                        </Group>
                        <Group gap="sm" wrap="wrap">
                          <Button variant="outline" size="sm">Outline</Button>
                          <Button variant="subtle" size="sm">Subtle</Button>
                          <Button variant="default" size="sm">Default</Button>
                        </Group>
                      </Stack>
                    </ComponentCard>
                    <ComponentCard title="Button states" meta="Disabled · Loading · Icon">
                      <Stack gap="sm">
                        <Group gap="sm" wrap="wrap">
                          <Button size="sm" leftSection={<IconCirclePlus size={16} />}>Create new</Button>
                          <Button size="sm" variant="default" leftSection={<IconSettings size={16} />}>Settings</Button>
                        </Group>
                        <Group gap="sm" wrap="wrap">
                          <Button size="sm" disabled>Disabled</Button>
                          <Button size="sm" loading>Loading</Button>
                          <Button
                            size="sm"
                            variant="default"
                            aria-label="More actions"
                            px="xs"
                          >
                            <IconDots size={18} />
                          </Button>
                        </Group>
                      </Stack>
                    </ComponentCard>
                  </div>
                </section>
              )}

              {isVisible(['inputs', 'input', 'text', 'select', 'form']) && (
                <section className="component-section">
                  <SectionHeading
                    id="inputs"
                    eyebrow="02 — FORM ELEMENTS"
                    title="Inputs"
                    description="Friendly, flexible fields that make data entry feel effortless."
                  />
                  <div className="card-grid">
                    <ComponentCard title="Text fields" meta="Text · Number · Search">
                      <Stack gap="sm">
                        <TextInput label="Project name" placeholder="e.g. Summer campaign" />
                        <Group grow align="flex-start">
                          <NumberInput label="Team size" placeholder="4" min={1} max={99} />
                          <Select
                            label="Priority"
                            placeholder="Choose one"
                            data={['Low', 'Medium', 'High']}
                            rightSection={<IconChevronDown size={15} />}
                          />
                        </Group>
                      </Stack>
                    </ComponentCard>
                    <ComponentCard title="Textarea" meta="With character count">
                      <Textarea
                        label="Description"
                        placeholder="What are you working on?"
                        minRows={4}
                        maxLength={180}
                        description="A short summary helps your team stay in the loop."
                        value={description}
                        onChange={(event) => setDescription(event.currentTarget.value)}
                      />
                      <Text className="character-count">{description.length} / 180</Text>
                    </ComponentCard>
                  </div>
                </section>
              )}

              {isVisible(['selection', 'checkbox', 'switch', 'radio', 'slider', 'toggle']) && (
                <section className="component-section">
                  <SectionHeading
                    id="selection"
                    eyebrow="03 — CHOICES"
                    title="Selection controls"
                    description="Simple ways to make a choice, set a preference, or fine-tune a value."
                  />
                  <div className="card-grid three-columns">
                    <ComponentCard title="Checkboxes" meta="Select any that apply">
                      <Stack gap="sm">
                        <Checkbox defaultChecked label="Email notifications" />
                        <Checkbox label="Weekly summary" />
                        <Checkbox label="Product updates" />
                      </Stack>
                    </ComponentCard>
                    <ComponentCard title="Toggle & radio" meta="Quick preferences">
                      <Stack gap="md">
                        <Switch defaultChecked label="Enable workspace" />
                        <Divider />
                        <Radio.Group name="plan" defaultValue="monthly" label="Billing cycle">
                          <Group mt="xs" gap="md">
                            <Radio value="monthly" label="Monthly" />
                            <Radio value="yearly" label="Yearly" />
                          </Group>
                        </Radio.Group>
                      </Stack>
                    </ComponentCard>
                    <ComponentCard title="Slider" meta={`Volume · ${volume}%`}>
                      <Stack gap="lg" pt="xs">
                        <Slider
                          value={volume}
                          onChange={setVolume}
                          marks={[
                            { value: 0, label: '0' },
                            { value: 50, label: '50' },
                            { value: 100, label: '100' },
                          ]}
                          aria-label="Volume"
                        />
                        <SegmentedControl
                          fullWidth
                          defaultValue="comfortable"
                          data={['Compact', 'Comfortable', 'Spacious']}
                        />
                      </Stack>
                    </ComponentCard>
                  </div>
                </section>
              )}

              {isVisible(['feedback', 'alert', 'badge', 'progress', 'status']) && (
                <section className="component-section">
                  <SectionHeading
                    id="feedback"
                    eyebrow="04 — COMMUNICATION"
                    title="Feedback & status"
                    description="Helpful signals that keep people informed without getting in the way."
                  />
                  <div className="card-grid">
                    <ComponentCard title="Alerts" meta="A little context goes a long way">
                      <Stack gap="sm">
                        <Alert
                          variant="light"
                          color="green"
                          icon={<IconCheck size={16} />}
                          title="Changes saved"
                          radius="md"
                        >
                          Your workspace is up to date.
                        </Alert>
                        <Alert
                          variant="light"
                          color="orange"
                          icon={<IconAlertCircle size={16} />}
                          title="Almost there"
                          radius="md"
                        >
                          Add a profile photo to finish setup.
                        </Alert>
                      </Stack>
                    </ComponentCard>
                    <ComponentCard title="Badges & progress" meta="At-a-glance status">
                      <Stack gap="lg">
                        <Group gap="xs" wrap="wrap">
                          <Badge color="green" variant="light">Published</Badge>
                          <Badge color="blue" variant="light">In progress</Badge>
                          <Badge color="orange" variant="light">Needs review</Badge>
                          <Badge color="gray" variant="light">Draft</Badge>
                          <Badge color="violet" variant="light" leftSection={<IconSparkles size={11} />}>New</Badge>
                        </Group>
                        <div>
                          <Group justify="space-between" mb={7}>
                            <Text size="sm" fw={550}>Profile completion</Text>
                            <Text size="sm" c="dimmed">72%</Text>
                          </Group>
                          <Progress value={72} radius="xl" size="sm" />
                        </div>
                      </Stack>
                    </ComponentCard>
                  </div>
                </section>
              )}

              {isVisible(['data display', 'tabs', 'table', 'data', 'table']) && (
                <section className="component-section">
                  <SectionHeading
                    id="data-display"
                    eyebrow="05 — ORGANIZATION"
                    title="Data display"
                    description="Organize information into clear, scannable patterns."
                  />
                  <div className="card-grid">
                    <ComponentCard title="Tabs" meta="Keep related views together">
                      <Tabs value={activeTab} onChange={setActiveTab} color="violet">
                        <Tabs.List>
                          <Tabs.Tab value="preview">Preview</Tabs.Tab>
                          <Tabs.Tab value="activity">Activity</Tabs.Tab>
                          <Tabs.Tab value="settings">Settings</Tabs.Tab>
                        </Tabs.List>
                        <Tabs.Panel value="preview" pt="md">
                          <Group gap="sm">
                            <ThemeIcon color="violet" variant="light" radius="md">
                              <IconComponents size={17} />
                            </ThemeIcon>
                            <div>
                              <Text size="sm" fw={550}>Component preview</Text>
                              <Text size="xs" c="dimmed">Your content goes right here.</Text>
                            </div>
                          </Group>
                        </Tabs.Panel>
                        <Tabs.Panel value="activity" pt="md">
                          <Text size="sm" c="dimmed">No recent activity. Check back soon.</Text>
                        </Tabs.Panel>
                        <Tabs.Panel value="settings" pt="md">
                          <Text size="sm" c="dimmed">Settings for this component are ready to customize.</Text>
                        </Tabs.Panel>
                      </Tabs>
                    </ComponentCard>
                    <ComponentCard title="Team table" meta="A compact view of your workspace">
                      <div className="table-scroll">
                        <table className="team-table">
                          <thead>
                            <tr><th>Member</th><th>Role</th><th>Status</th></tr>
                          </thead>
                          <tbody>
                            <tr>
                              <td><span className="table-avatar lilac">JD</span>Jamie Dawson</td>
                              <td>Owner</td>
                              <td><span className="status-pill online">Active</span></td>
                            </tr>
                            <tr>
                              <td><span className="table-avatar peach">AL</span>Alex Lee</td>
                              <td>Designer</td>
                              <td><span className="status-pill online">Active</span></td>
                            </tr>
                            <tr>
                              <td><span className="table-avatar mint">MR</span>Morgan Reed</td>
                              <td>Developer</td>
                              <td><span className="status-pill invited">Invited</span></td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </ComponentCard>
                  </div>
                </section>
              )}
            </div>

            <footer className="page-footer">
              <Text size="xs" c="dimmed">Made for teams who care about the details.</Text>
              <Group gap={6}>
                <span className="footer-dot" />
                <Text size="xs" c="dimmed">All systems normal</Text>
              </Group>
            </footer>
          </Container>
          ) : (
            <Container className="page-container" size="xl">
              <WorkspacePages
                page={activePage}
                onNavigate={navigateToPage}
                onInvite={openInviteDialog}
              />
            </Container>
          )}
        </main>
      </div>

      <Modal
        opened={opened}
        onClose={close}
        title={dialogType === 'invite' ? 'Invite a teammate' : 'Add a component'}
        centered
        radius="lg"
      >
        <Stack>
          <Text c="dimmed" size="sm">
            {dialogType === 'invite'
              ? 'Send an invite to someone who should join your workspace.'
              : 'Component requests help us build the library around your workflow.'}
          </Text>
          <TextInput
            label={dialogType === 'invite' ? 'Email address' : 'Component name'}
            placeholder={dialogType === 'invite' ? 'name@example.com' : 'e.g. Date range picker'}
          />
          {dialogType === 'component' && (
            <Textarea label="What do you need?" placeholder="Tell us a little more..." minRows={3} />
          )}
          <Group justify="flex-end">
            <Button variant="default" onClick={close}>Cancel</Button>
            <Button onClick={close}>{dialogType === 'invite' ? 'Send invite' : 'Send request'}</Button>
          </Group>
        </Stack>
      </Modal>
      {isPageLoading && <PagePreloader page={loadingPage} />}
    </MantineProvider>
  );
}

export default App;

createRoot(document.getElementById('root')).render(<App />);
