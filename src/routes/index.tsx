import { createFileRoute } from '@tanstack/react-router'
import { useMemo, useState } from 'react'
import {
  BadgeCheck,
  BookOpen,
  CalendarCheck2,
  CircleDollarSign,
  ClipboardCheck,
  FileBadge,
  GraduationCap,
  Landmark,
  LayoutList,
  NotebookPen,
  School,
  ShieldCheck,
  UserCheck,
} from 'lucide-react'

type ApprovalState = 'pending' | 'approved' | 'rejected'
type PaymentState = 'paid' | 'partial' | 'overdue'

type Student = {
  id: string
  name: string
  program: string
  year: string
  accountStatus: ApprovalState
  idStatus: ApprovalState
  profileStatus: ApprovalState
  supplementaryStatus: ApprovalState
  courseRegistrationStatus: ApprovalState
  examCardGenerated: boolean
  clearanceStatus: ApprovalState
  feeStatus: PaymentState
}

type TimetableSlot = {
  id: string
  course: string
  day: string
  time: string
  room: string
  published: boolean
}

type RoomBooking = {
  id: string
  requester: string
  room: string
  slot: string
  status: ApprovalState
}

type MarkEntry = {
  id: string
  studentName: string
  course: string
  score: number
  posted: boolean
}

const starterStudents: Student[] = [
  {
    id: 'STU-1021',
    name: 'Amina Yusuf',
    program: 'BSc MIS',
    year: 'Year 2',
    accountStatus: 'pending',
    idStatus: 'pending',
    profileStatus: 'pending',
    supplementaryStatus: 'pending',
    courseRegistrationStatus: 'pending',
    examCardGenerated: false,
    clearanceStatus: 'pending',
    feeStatus: 'partial',
  },
  {
    id: 'STU-1034',
    name: 'Daniel Mensah',
    program: 'BSc CS',
    year: 'Year 3',
    accountStatus: 'approved',
    idStatus: 'approved',
    profileStatus: 'approved',
    supplementaryStatus: 'approved',
    courseRegistrationStatus: 'approved',
    examCardGenerated: true,
    clearanceStatus: 'approved',
    feeStatus: 'paid',
  },
  {
    id: 'STU-1050',
    name: 'Leila Hassan',
    program: 'BSc IT',
    year: 'Year 1',
    accountStatus: 'approved',
    idStatus: 'pending',
    profileStatus: 'approved',
    supplementaryStatus: 'pending',
    courseRegistrationStatus: 'pending',
    examCardGenerated: false,
    clearanceStatus: 'pending',
    feeStatus: 'overdue',
  },
]

const starterTimetable: TimetableSlot[] = [
  {
    id: 'TT-01',
    course: 'Database Systems',
    day: 'Monday',
    time: '08:00 - 10:00',
    room: 'Lab 2',
    published: true,
  },
  {
    id: 'TT-02',
    course: 'Management Theory',
    day: 'Wednesday',
    time: '10:00 - 12:00',
    room: 'Hall B',
    published: false,
  },
]

const starterRoomBookings: RoomBooking[] = [
  {
    id: 'RB-220',
    requester: 'MIS Department',
    room: 'Room A3',
    slot: 'Tuesday 14:00 - 16:00',
    status: 'pending',
  },
  {
    id: 'RB-221',
    requester: 'Exam Office',
    room: 'Hall C',
    slot: 'Friday 09:00 - 12:00',
    status: 'approved',
  },
]

const starterMarks: MarkEntry[] = [
  {
    id: 'MK-01',
    studentName: 'Amina Yusuf',
    course: 'Data Analytics',
    score: 67,
    posted: false,
  },
  {
    id: 'MK-02',
    studentName: 'Leila Hassan',
    course: 'Computer Networks',
    score: 74,
    posted: true,
  },
]

export const Route = createFileRoute('/')({
  component: Dashboard,
})

function Dashboard() {
  const [students, setStudents] = useState<Student[]>(starterStudents)
  const [timetable, setTimetable] = useState<TimetableSlot[]>(starterTimetable)
  const [bookings, setBookings] = useState<RoomBooking[]>(starterRoomBookings)
  const [marks, setMarks] = useState<MarkEntry[]>(starterMarks)

  const [newStudentName, setNewStudentName] = useState('')
  const [newStudentProgram, setNewStudentProgram] = useState('BSc MIS')

  const pendingCounts = useMemo(
    () => ({
      account: students.filter((s) => s.accountStatus === 'pending').length,
      id: students.filter((s) => s.idStatus === 'pending').length,
      profile: students.filter((s) => s.profileStatus === 'pending').length,
      supplementary: students.filter((s) => s.supplementaryStatus === 'pending').length,
      courses: students.filter((s) => s.courseRegistrationStatus === 'pending').length,
      bookings: bookings.filter((b) => b.status === 'pending').length,
      clearance: students.filter((s) => s.clearanceStatus === 'pending').length,
    }),
    [bookings, students],
  )

  const approvedExamCards = students.filter((s) => s.examCardGenerated).length

  const updateStudent = (
    studentId: string,
    patch: Partial<Omit<Student, 'id' | 'name' | 'program' | 'year'>>,
  ) => {
    setStudents((prev) =>
      prev.map((student) =>
        student.id === studentId ? { ...student, ...patch } : student,
      ),
    )
  }

  const addStudentRegistration = () => {
    const trimmedName = newStudentName.trim()
    if (!trimmedName) return

    const registrationId = `STU-${1100 + students.length}`
    setStudents((prev) => [
      {
        id: registrationId,
        name: trimmedName,
        program: newStudentProgram,
        year: 'Year 1',
        accountStatus: 'pending',
        idStatus: 'pending',
        profileStatus: 'pending',
        supplementaryStatus: 'pending',
        courseRegistrationStatus: 'pending',
        examCardGenerated: false,
        clearanceStatus: 'pending',
        feeStatus: 'partial',
      },
      ...prev,
    ])

    setNewStudentName('')
  }

  const generateExamCard = (student: Student) => {
    const isEligible =
      student.accountStatus === 'approved' &&
      student.idStatus === 'approved' &&
      student.profileStatus === 'approved' &&
      student.courseRegistrationStatus === 'approved' &&
      student.clearanceStatus === 'approved' &&
      student.feeStatus !== 'overdue'

    if (isEligible) {
      updateStudent(student.id, { examCardGenerated: true })
    }
  }

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,#fef3c7_0%,#fffbeb_45%,#f8fafc_100%)] text-slate-900">
      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <section className="mb-8 rounded-2xl border border-amber-200 bg-white/80 p-6 shadow-sm backdrop-blur">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-amber-700">
                Student MIS Dashboard
              </p>
              <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                Admin Approval Workflow
              </h1>
              <p className="mt-2 max-w-3xl text-sm text-slate-600 sm:text-base">
                Centralized workflow for student registration, approval tasks, academics, exams,
                facilities, and finance operations.
              </p>
            </div>
            <div className="rounded-xl bg-amber-100 px-4 py-3 text-sm font-medium text-amber-900">
              Pending queue: {Object.values(pendingCounts).reduce((a, b) => a + b, 0)}
            </div>
          </div>
        </section>

        <section className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <MetricCard
            icon={<UserCheck className="h-5 w-5" />}
            label="Pending Accounts"
            value={pendingCounts.account}
          />
          <MetricCard
            icon={<FileBadge className="h-5 w-5" />}
            label="ID / Profile Pending"
            value={pendingCounts.id + pendingCounts.profile}
          />
          <MetricCard
            icon={<ClipboardCheck className="h-5 w-5" />}
            label="Exam Cards Generated"
            value={approvedExamCards}
          />
          <MetricCard
            icon={<CircleDollarSign className="h-5 w-5" />}
            label="Fee Overdue"
            value={students.filter((s) => s.feeStatus === 'overdue').length}
          />
        </section>

        <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
          <Panel
            title="Student Registration"
            subtitle="New students enter with pending account status"
            icon={<GraduationCap className="h-5 w-5" />}
          >
            <div className="mb-4 grid gap-3 sm:grid-cols-[1.2fr_1fr_auto]">
              <input
                className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none ring-amber-400/40 transition focus:ring"
                placeholder="Student full name"
                value={newStudentName}
                onChange={(event) => setNewStudentName(event.target.value)}
              />
              <select
                className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none ring-amber-400/40 transition focus:ring"
                value={newStudentProgram}
                onChange={(event) => setNewStudentProgram(event.target.value)}
              >
                <option>BSc MIS</option>
                <option>BSc CS</option>
                <option>BSc IT</option>
                <option>BBA</option>
              </select>
              <button
                className="rounded-lg bg-amber-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-amber-600"
                onClick={addStudentRegistration}
                type="button"
              >
                Register
              </button>
            </div>

            <ul className="space-y-2">
              {students.map((student) => (
                <li
                  key={student.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2"
                >
                  <div>
                    <p className="text-sm font-semibold">{student.name}</p>
                    <p className="text-xs text-slate-500">
                      {student.id} • {student.program} • {student.year}
                    </p>
                  </div>
                  <StatusPill state={student.accountStatus} />
                </li>
              ))}
            </ul>
          </Panel>

          <Panel
            title="Admin Account Approval"
            subtitle="Approve or reject student account activation"
            icon={<ShieldCheck className="h-5 w-5" />}
          >
            <ul className="space-y-3">
              {students.map((student) => (
                <li
                  key={`approval-${student.id}`}
                  className="rounded-lg border border-slate-200 bg-white px-3 py-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="text-sm font-semibold">{student.name}</p>
                    <StatusPill state={student.accountStatus} />
                  </div>
                  <div className="mt-2 flex gap-2">
                    <ActionButton
                      onClick={() => updateStudent(student.id, { accountStatus: 'approved' })}
                      text="Approve"
                    />
                    <ActionButton
                      danger
                      onClick={() => updateStudent(student.id, { accountStatus: 'rejected' })}
                      text="Reject"
                    />
                  </div>
                </li>
              ))}
            </ul>
          </Panel>

          <Panel
            title="ID and Profile Approval"
            subtitle="Validate IDs and profile records before exam access"
            icon={<BadgeCheck className="h-5 w-5" />}
          >
            <ul className="space-y-3">
              {students.map((student) => (
                <li
                  key={`identity-${student.id}`}
                  className="rounded-lg border border-slate-200 bg-white px-3 py-3"
                >
                  <p className="text-sm font-semibold">{student.name}</p>
                  <div className="mt-2 flex flex-wrap gap-2 text-xs">
                    <span className="rounded-md bg-slate-100 px-2 py-1">ID: {student.idStatus}</span>
                    <span className="rounded-md bg-slate-100 px-2 py-1">
                      Profile: {student.profileStatus}
                    </span>
                  </div>
                  <div className="mt-2 flex flex-wrap gap-2">
                    <ActionButton
                      onClick={() => updateStudent(student.id, { idStatus: 'approved' })}
                      text="Approve ID"
                    />
                    <ActionButton
                      onClick={() => updateStudent(student.id, { profileStatus: 'approved' })}
                      text="Approve Profile"
                    />
                  </div>
                </li>
              ))}
            </ul>
          </Panel>

          <Panel
            title="Supplementary Exam Requests"
            subtitle="Track requests from students and route decisions"
            icon={<NotebookPen className="h-5 w-5" />}
          >
            <ul className="space-y-3">
              {students.map((student) => (
                <li
                  key={`supp-${student.id}`}
                  className="rounded-lg border border-slate-200 bg-white px-3 py-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-semibold">{student.name}</p>
                    <StatusPill state={student.supplementaryStatus} />
                  </div>
                  <div className="mt-2 flex gap-2">
                    <ActionButton
                      onClick={() => updateStudent(student.id, { supplementaryStatus: 'approved' })}
                      text="Approve Request"
                    />
                    <ActionButton
                      danger
                      onClick={() => updateStudent(student.id, { supplementaryStatus: 'rejected' })}
                      text="Decline"
                    />
                  </div>
                </li>
              ))}
            </ul>
          </Panel>

          <Panel
            title="Timetable Management"
            subtitle="Publish and update academic timetable slots"
            icon={<LayoutList className="h-5 w-5" />}
          >
            <ul className="space-y-3">
              {timetable.map((slot) => (
                <li
                  key={slot.id}
                  className="rounded-lg border border-slate-200 bg-white px-3 py-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-sm font-semibold">{slot.course}</p>
                    <span
                      className={`rounded-full px-2 py-1 text-xs font-semibold ${
                        slot.published
                          ? 'bg-emerald-100 text-emerald-700'
                          : 'bg-amber-100 text-amber-700'
                      }`}
                    >
                      {slot.published ? 'Published' : 'Draft'}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-slate-500">
                    {slot.day} • {slot.time} • {slot.room}
                  </p>
                  <button
                    className="mt-2 rounded-md bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white"
                    onClick={() =>
                      setTimetable((prev) =>
                        prev.map((item) =>
                          item.id === slot.id
                            ? { ...item, published: !item.published }
                            : item,
                        ),
                      )
                    }
                    type="button"
                  >
                    {slot.published ? 'Unpublish' : 'Publish'}
                  </button>
                </li>
              ))}
            </ul>
          </Panel>

          <Panel
            title="Course Registration"
            subtitle="Approve student-selected semester courses"
            icon={<BookOpen className="h-5 w-5" />}
          >
            <ul className="space-y-3">
              {students.map((student) => (
                <li
                  key={`course-${student.id}`}
                  className="rounded-lg border border-slate-200 bg-white px-3 py-3"
                >
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-semibold">{student.name}</p>
                    <StatusPill state={student.courseRegistrationStatus} />
                  </div>
                  <div className="mt-2 flex gap-2">
                    <ActionButton
                      onClick={() =>
                        updateStudent(student.id, {
                          courseRegistrationStatus: 'approved',
                        })
                      }
                      text="Approve Courses"
                    />
                    <ActionButton
                      danger
                      onClick={() =>
                        updateStudent(student.id, {
                          courseRegistrationStatus: 'rejected',
                        })
                      }
                      text="Reject"
                    />
                  </div>
                </li>
              ))}
            </ul>
          </Panel>

          <Panel
            title="Exam Card Generation"
            subtitle="Generate exam cards after all compliance checks"
            icon={<CalendarCheck2 className="h-5 w-5" />}
          >
            <ul className="space-y-3">
              {students.map((student) => {
                const isEligible =
                  student.accountStatus === 'approved' &&
                  student.idStatus === 'approved' &&
                  student.profileStatus === 'approved' &&
                  student.courseRegistrationStatus === 'approved' &&
                  student.clearanceStatus === 'approved' &&
                  student.feeStatus !== 'overdue'

                return (
                  <li
                    key={`exam-${student.id}`}
                    className="rounded-lg border border-slate-200 bg-white px-3 py-3"
                  >
                    <p className="text-sm font-semibold">{student.name}</p>
                    <p className="mt-1 text-xs text-slate-500">
                      Eligibility: {isEligible ? 'Ready' : 'Waiting for approvals'}
                    </p>
                    <div className="mt-2 flex items-center justify-between gap-2">
                      <span
                        className={`rounded-full px-2 py-1 text-xs font-semibold ${
                          student.examCardGenerated
                            ? 'bg-emerald-100 text-emerald-700'
                            : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {student.examCardGenerated ? 'Generated' : 'Not generated'}
                      </span>
                      <button
                        className="rounded-md bg-amber-500 px-3 py-1.5 text-xs font-semibold text-white disabled:cursor-not-allowed disabled:bg-amber-200"
                        disabled={!isEligible || student.examCardGenerated}
                        onClick={() => generateExamCard(student)}
                        type="button"
                      >
                        Generate Card
                      </button>
                    </div>
                  </li>
                )
              })}
            </ul>
          </Panel>

          <Panel
            title="Room Bookings"
            subtitle="Approve academic and exam room reservations"
            icon={<School className="h-5 w-5" />}
          >
            <ul className="space-y-3">
              {bookings.map((booking) => (
                <li
                  key={booking.id}
                  className="rounded-lg border border-slate-200 bg-white px-3 py-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-semibold">{booking.requester}</p>
                    <StatusPill state={booking.status} />
                  </div>
                  <p className="mt-1 text-xs text-slate-500">
                    {booking.room} • {booking.slot}
                  </p>
                  <div className="mt-2 flex gap-2">
                    <ActionButton
                      onClick={() =>
                        setBookings((prev) =>
                          prev.map((item) =>
                            item.id === booking.id
                              ? { ...item, status: 'approved' }
                              : item,
                          ),
                        )
                      }
                      text="Approve"
                    />
                    <ActionButton
                      danger
                      onClick={() =>
                        setBookings((prev) =>
                          prev.map((item) =>
                            item.id === booking.id
                              ? { ...item, status: 'rejected' }
                              : item,
                          ),
                        )
                      }
                      text="Reject"
                    />
                  </div>
                </li>
              ))}
            </ul>
          </Panel>

          <Panel
            title="Marks Entry"
            subtitle="Record and post semester marks"
            icon={<Landmark className="h-5 w-5" />}
          >
            <ul className="space-y-3">
              {marks.map((mark) => (
                <li
                  key={mark.id}
                  className="rounded-lg border border-slate-200 bg-white px-3 py-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-semibold">
                      {mark.studentName} • {mark.course}
                    </p>
                    <span className="text-sm font-bold text-slate-900">
                      {mark.score}%
                    </span>
                  </div>
                  <div className="mt-2 flex items-center justify-between gap-2">
                    <span
                      className={`rounded-full px-2 py-1 text-xs font-semibold ${
                        mark.posted
                          ? 'bg-emerald-100 text-emerald-700'
                          : 'bg-amber-100 text-amber-700'
                      }`}
                    >
                      {mark.posted ? 'Posted' : 'Pending Post'}
                    </span>
                    <button
                      className="rounded-md bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white"
                      onClick={() =>
                        setMarks((prev) =>
                          prev.map((item) =>
                            item.id === mark.id
                              ? { ...item, posted: !item.posted }
                              : item,
                          ),
                        )
                      }
                      type="button"
                    >
                      {mark.posted ? 'Unpost' : 'Post Marks'}
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </Panel>

          <Panel
            title="Student Clearance"
            subtitle="Departmental and financial clearance workflow"
            icon={<ClipboardCheck className="h-5 w-5" />}
          >
            <ul className="space-y-3">
              {students.map((student) => (
                <li
                  key={`clearance-${student.id}`}
                  className="rounded-lg border border-slate-200 bg-white px-3 py-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-semibold">{student.name}</p>
                    <StatusPill state={student.clearanceStatus} />
                  </div>
                  <div className="mt-2 flex gap-2">
                    <ActionButton
                      onClick={() => updateStudent(student.id, { clearanceStatus: 'approved' })}
                      text="Clear Student"
                    />
                    <ActionButton
                      danger
                      onClick={() => updateStudent(student.id, { clearanceStatus: 'rejected' })}
                      text="Hold Clearance"
                    />
                  </div>
                </li>
              ))}
            </ul>
          </Panel>

          <Panel
            title="Fee Management"
            subtitle="Track and update fee payment standing"
            icon={<CircleDollarSign className="h-5 w-5" />}
          >
            <ul className="space-y-3">
              {students.map((student) => (
                <li
                  key={`fees-${student.id}`}
                  className="rounded-lg border border-slate-200 bg-white px-3 py-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-semibold">{student.name}</p>
                    <span
                      className={`rounded-full px-2 py-1 text-xs font-semibold ${
                        student.feeStatus === 'paid'
                          ? 'bg-emerald-100 text-emerald-700'
                          : student.feeStatus === 'partial'
                            ? 'bg-amber-100 text-amber-700'
                            : 'bg-rose-100 text-rose-700'
                      }`}
                    >
                      {student.feeStatus}
                    </span>
                  </div>
                  <div className="mt-2 flex flex-wrap gap-2">
                    <ActionButton
                      onClick={() => updateStudent(student.id, { feeStatus: 'paid' })}
                      text="Mark Paid"
                    />
                    <ActionButton
                      onClick={() => updateStudent(student.id, { feeStatus: 'partial' })}
                      text="Mark Partial"
                    />
                    <ActionButton
                      danger
                      onClick={() => updateStudent(student.id, { feeStatus: 'overdue' })}
                      text="Mark Overdue"
                    />
                  </div>
                </li>
              ))}
            </ul>
          </Panel>
        </div>
      </main>
    </div>
  )
}

function MetricCard({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode
  label: string
  value: number
}) {
  return (
    <article className="rounded-xl border border-slate-200 bg-white/90 p-4 shadow-sm backdrop-blur">
      <div className="mb-2 inline-flex rounded-md bg-amber-100 p-2 text-amber-800">{icon}</div>
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">{label}</p>
      <p className="mt-1 text-2xl font-bold text-slate-900">{value}</p>
    </article>
  )
}

function Panel({
  title,
  subtitle,
  icon,
  children,
}: {
  title: string
  subtitle: string
  icon: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white/90 p-5 shadow-sm backdrop-blur">
      <div className="mb-4 flex items-start gap-3">
        <span className="rounded-md bg-slate-900 p-2 text-white">{icon}</span>
        <div>
          <h2 className="text-lg font-bold text-slate-900">{title}</h2>
          <p className="text-sm text-slate-500">{subtitle}</p>
        </div>
      </div>
      {children}
    </section>
  )
}

function StatusPill({ state }: { state: ApprovalState }) {
  const classes =
    state === 'approved'
      ? 'bg-emerald-100 text-emerald-700'
      : state === 'rejected'
        ? 'bg-rose-100 text-rose-700'
        : 'bg-amber-100 text-amber-700'

  return <span className={`rounded-full px-2 py-1 text-xs font-semibold ${classes}`}>{state}</span>
}

function ActionButton({
  text,
  onClick,
  danger,
}: {
  text: string
  onClick: () => void
  danger?: boolean
}) {
  return (
    <button
      className={`rounded-md px-3 py-1.5 text-xs font-semibold text-white ${
        danger ? 'bg-rose-500 hover:bg-rose-600' : 'bg-emerald-600 hover:bg-emerald-700'
      }`}
      onClick={onClick}
      type="button"
    >
      {text}
    </button>
  )
}
