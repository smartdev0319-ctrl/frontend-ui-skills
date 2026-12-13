import React, { useState } from 'react';
import {
  Badge,
  Button,
  Card,
  Group,
  Progress,
  Select,
  SegmentedControl,
  Stack,
  Switch,
  Tabs,
  Text,
  TextInput,
  Title,
} from '@mantine/core';
import {
  IconActivity,
  IconArrowUpRight,
  IconChartBar,
  IconCheck,
  IconCirclePlus,
  IconComponents,
  IconDownload,
  IconMail,
  IconSettings,
  IconSparkles,
  IconUsers,
} from '@tabler/icons-react';

const pageCopy = {
  Overview: {
    eyebrow: 'YOUR WORKSPACE',
    title: 'A little overview',
    description: 'A clear view of what is happening across your workspace.',
  },
  Analytics: {
    eyebrow: 'YOUR ACTIVITY',
    title: 'Analytics',
    description: 'See how your library is being used and where your team is focused.',
  },
  Team: {
    eyebrow: 'YOUR PEOPLE',
    title: 'Team',
    description: 'Bring the right people together and keep everyone in sync.',
  },
  Settings: {
    eyebrow: 'MAKE IT YOURS',
    title: 'Workspace settings',
    description: 'Manage your workspace details and notification preferences.',
  },
};

const members = [
  { initials: 'JD', name: 'Jamie Dawson', email: 'jamie@studio.co', role: 'Owner', status: 'Active', color: 'lilac' },
  { initials: 'AL', name: 'Alex Lee', email: 'alex@studio.co', role: 'Designer', status: 'Active', color: 'peach' },
  { initials: 'MR', name: 'Morgan Reed', email: 'morgan@studio.co', role: 'Developer', status: 'Invited', color: 'mint' },
  { initials: 'SK', name: 'Sam Kim', email: 'sam@studio.co', role: 'Viewer', status: 'Active', color: 'blue' },
];

function PageHeading({ page, action }) {
  const copy = pageCopy[page];

  return (
    <section className="page-intro workspace-page-intro">
      <div className="intro-copy">
        <div className="intro-kicker">
          <span className="kicker-sparkle"><IconSparkles size={14} /></span>
          {copy.eyebrow}
        </div>
        <Title order={1}>{copy.title}</Title>
        <Text className="intro-description">{copy.description}</Text>
      </div>
      {action}
    </section>
  );
}

function Panel({ title, subtitle, children, className = '' }) {
  return (
    <Card className={`component-card workspace-panel ${className}`} radius="lg" padding="lg">
      <Group justify="space-between" mb="lg" align="flex-start">
        <div>
          <Text fw={650} size="sm">{title}</Text>
          {subtitle && <Text className="card-meta">{subtitle}</Text>}
        </div>
      </Group>
      {children}
    </Card>
  );
}

function WorkspacePages({ page, onNavigate, onInvite }) {
  const [range, setRange] = useState('7 days');
  const [saved, setSaved] = useState(false);

  return (
    <div className="workspace-page">
      <PageHeading
        page={page}
        action={
          page === 'Team' ? (
            <Button leftSection={<IconCirclePlus size={16} />} size="sm" onClick={onInvite}>
              Invite teammate
            </Button>
          ) : page === 'Analytics' ? (
            <Button variant="default" leftSection={<IconDownload size={16} />} size="sm" onClick={() => window.print()}>
              Export report
            </Button>
          ) : null
        }
      />

      {page === 'Overview' && (
        <>
          <section className="stats-grid workspace-stats" aria-label="Workspace overview">
            <Card className="stat-card" radius="lg" padding="md">
              <div className="stat-icon purple"><IconComponents size={18} /></div>
              <div className="stat-content"><Text className="stat-label">Components</Text><Text className="stat-value">24</Text></div>
              <Text className="stat-note positive"><IconArrowUpRight size={14} /> 4 new</Text>
            </Card>
            <Card className="stat-card" radius="lg" padding="md">
              <div className="stat-icon blue"><IconUsers size={18} /></div>
              <div className="stat-content"><Text className="stat-label">Team members</Text><Text className="stat-value">08</Text></div>
              <Text className="stat-note">2 pending</Text>
            </Card>
            <Card className="stat-card" radius="lg" padding="md">
              <div className="stat-icon green"><IconActivity size={18} /></div>
              <div className="stat-content"><Text className="stat-label">Weekly usage</Text><Text className="stat-value">1.2k</Text></div>
              <Text className="stat-note positive"><IconArrowUpRight size={14} /> 12.8%</Text>
            </Card>
            <Card className="stat-card" radius="lg" padding="md">
              <div className="stat-icon orange"><IconCheck size={18} /></div>
              <div className="stat-content"><Text className="stat-label">Ready to use</Text><Text className="stat-value">75%</Text></div>
              <Progress className="overview-progress" value={75} size="xs" radius="xl" />
            </Card>
          </section>

          <div className="workspace-grid overview-grid">
            <Panel title="Recent activity" subtitle="The latest updates from your workspace">
              <div className="activity-list">
                <div className="activity-entry">
                  <span className="activity-icon purple"><IconComponents size={15} /></span>
                  <div><Text size="sm" fw={550}>Button states updated</Text><Text size="xs" c="dimmed">Jamie Dawson · 18 minutes ago</Text></div>
                  <Badge color="violet" variant="light">Components</Badge>
                </div>
                <div className="activity-entry">
                  <span className="activity-icon green"><IconCheck size={15} /></span>
                  <div><Text size="sm" fw={550}>New input styles published</Text><Text size="xs" c="dimmed">Alex Lee · 2 hours ago</Text></div>
                  <Badge color="green" variant="light">Published</Badge>
                </div>
                <div className="activity-entry">
                  <span className="activity-icon blue"><IconUsers size={15} /></span>
                  <div><Text size="sm" fw={550}>Morgan joined the workspace</Text><Text size="xs" c="dimmed">Yesterday at 4:32 PM</Text></div>
                  <Badge color="blue" variant="light">Team</Badge>
                </div>
              </div>
            </Panel>
            <Panel title="Getting started" subtitle="A few small steps to get you going">
              <Stack gap="md">
                <div className="setup-progress">
                  <div className="setup-progress-head"><Text size="sm" fw={550}>Workspace setup</Text><Text size="xs" c="dimmed">3 of 4 complete</Text></div>
                  <Progress value={75} size="sm" radius="xl" />
                </div>
                <div className="setup-item done"><span><IconCheck size={13} /></span><Text size="sm">Create your first component</Text></div>
                <div className="setup-item done"><span><IconCheck size={13} /></span><Text size="sm">Invite your team</Text></div>
                <div className="setup-item"><span>3</span><Text size="sm">Review workspace settings</Text></div>
                <Button variant="light" color="violet" onClick={() => onNavigate('Components')}>Browse components</Button>
              </Stack>
            </Panel>
          </div>
        </>
      )}

      {page === 'Analytics' && (
        <>
          <section className="stats-grid workspace-stats" aria-label="Analytics summary">
            <Card className="stat-card" radius="lg" padding="md">
              <div className="stat-icon purple"><IconActivity size={18} /></div>
              <div className="stat-content"><Text className="stat-label">Component views</Text><Text className="stat-value">8,492</Text></div>
              <Text className="stat-note positive"><IconArrowUpRight size={14} /> 18.4%</Text>
            </Card>
            <Card className="stat-card" radius="lg" padding="md">
              <div className="stat-icon green"><IconCheck size={18} /></div>
              <div className="stat-content"><Text className="stat-label">Adoption rate</Text><Text className="stat-value">76.8%</Text></div>
              <Text className="stat-note positive"><IconArrowUpRight size={14} /> 5.2%</Text>
            </Card>
            <Card className="stat-card" radius="lg" padding="md">
              <div className="stat-icon blue"><IconUsers size={18} /></div>
              <div className="stat-content"><Text className="stat-label">Active members</Text><Text className="stat-value">26</Text></div>
              <Text className="stat-note">This period</Text>
            </Card>
            <Card className="stat-card" radius="lg" padding="md">
              <div className="stat-icon orange"><IconChartBar size={18} /></div>
              <div className="stat-content"><Text className="stat-label">Top category</Text><Text className="stat-value">Inputs</Text></div>
              <Text className="stat-note">34% of views</Text>
            </Card>
          </section>
          <div className="workspace-grid analytics-grid">
            <Panel
              className="chart-panel"
              title="Component activity"
              subtitle="Views across your library"
            >
              <Group justify="flex-end" mb="md">
                <SegmentedControl
                  size="xs"
                  value={range}
                  onChange={setRange}
                  data={['7 days', '30 days', '90 days']}
                />
              </Group>
              <div className="bar-chart" role="img" aria-label={`Example component usage over ${range}`}>
                {[38, 55, 42, 75, 58, 84, 66, 94, 72, 81, 60, 100].map((height, index) => (
                  <div className="bar-column" key={index}>
                    <span style={{ height: `${height}%` }} />
                    <Text size="xs" c="dimmed">{['M', 'T', 'W', 'T', 'F', 'S', 'S', 'M', 'T', 'W', 'T', 'F'][index]}</Text>
                  </div>
                ))}
              </div>
              <div className="chart-legend"><span /> Component views <strong>8,492</strong></div>
            </Panel>
            <Panel title="Most used" subtitle="Popular components this week">
              <div className="popular-list">
                {[['Button', '2,408', 88], ['Text input', '1,824', 69], ['Select', '1,306', 52], ['Checkbox', '982', 38], ['Alert', '744', 29]].map(([label, total, width]) => (
                  <div className="popular-row" key={label}>
                    <Group justify="space-between"><Text size="sm">{label}</Text><Text size="xs" c="dimmed">{total}</Text></Group>
                    <Progress value={width} size="xs" radius="xl" />
                  </div>
                ))}
              </div>
            </Panel>
          </div>
        </>
      )}

      {page === 'Team' && (
        <div className="workspace-grid team-grid">
          <Panel title="Workspace members" subtitle="Manage who has access to your library">
            <div className="table-scroll">
              <table className="team-table team-directory">
                <thead><tr><th>Member</th><th>Role</th><th>Status</th></tr></thead>
                <tbody>
                  {members.map((member) => (
                    <tr key={member.email}>
                      <td><span className={`table-avatar ${member.color}`}>{member.initials}</span><span className="member-name">{member.name}<small>{member.email}</small></span></td>
                      <td>{member.role}</td>
                      <td><Badge color={member.status === 'Active' ? 'green' : 'orange'} variant="light">{member.status}</Badge></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Panel>
          <Panel title="Pending invitations" subtitle="Invites expire after 7 days">
            <Stack gap="md">
              <div className="invite-empty"><span className="invite-empty-icon"><IconMail size={20} /></span><Text size="sm" fw={550}>All caught up</Text><Text size="xs" c="dimmed">There are no pending invitations.</Text></div>
              <Button variant="light" color="violet" leftSection={<IconCirclePlus size={16} />} onClick={onInvite}>Invite teammate</Button>
            </Stack>
          </Panel>
        </div>
      )}

      {page === 'Settings' && (
        <div className="workspace-grid settings-grid">
          <Panel title="Workspace profile" subtitle="These details are visible to your team">
            <Stack gap="md">
              <TextInput label="Workspace name" defaultValue="Studio workspace" />
              <TextInput label="Workspace URL" defaultValue="studio.controlroom.app" />
              <Select label="Default role for new members" defaultValue="viewer" data={[
                { value: 'viewer', label: 'Viewer' },
                { value: 'designer', label: 'Designer' },
                { value: 'developer', label: 'Developer' },
              ]} />
              <Group justify="flex-end">
                {saved && <Text size="xs" c="green">Changes saved</Text>}
                <Button onClick={() => setSaved(true)}>Save changes</Button>
              </Group>
            </Stack>
          </Panel>
          <Panel title="Notifications" subtitle="Choose what you would like to hear about">
            <Stack gap="lg">
              <Switch defaultChecked label="Component updates" description="Get notified when a component changes." />
              <Switch defaultChecked label="Team activity" description="Stay up to date with workspace activity." />
              <Switch label="Weekly summary" description="A weekly recap delivered to your inbox." />
              <Tabs defaultValue="account">
                <Tabs.List>
                  <Tabs.Tab value="account" leftSection={<IconSettings size={14} />}>Account</Tabs.Tab>
                  <Tabs.Tab value="access" leftSection={<IconUsers size={14} />}>Access</Tabs.Tab>
                </Tabs.List>
                <Tabs.Panel value="account" pt="md"><Text size="xs" c="dimmed">Your workspace preferences are saved to this browser.</Text></Tabs.Panel>
                <Tabs.Panel value="access" pt="md"><Text size="xs" c="dimmed">Members can be invited from the Team page.</Text></Tabs.Panel>
              </Tabs>
            </Stack>
          </Panel>
        </div>
      )}

      {page === 'Overview' && (
        <div className="workspace-note">
          <IconSparkles size={16} />
          <Text size="xs">A fresh start: your dashboard is ready to customize.</Text>
        </div>
      )}
    </div>
  );
}

export { WorkspacePages };
