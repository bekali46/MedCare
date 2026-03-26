import type { ReactNode } from "react";
import {
  Activity,
  Apple,
  Bell,
  Brain,
  CalendarClock,
  ChevronRight,
  HeartPulse,
  Moon,
  Sparkles,
  User,
} from "lucide-react";

const compareData = [
  {
    title: "Базовый план",
    badge: "Текущий",
    pressure: "127/85",
    pulse: 68,
    glucose: "6,1",
    sleep: "7.0",
    kcal: "1800 / 1800",
    breakfast: "Овсянка с бананом и орехами",
    snack: "Йогурт с ягодами",
    lunch: "Курица, киноа и овощи",
    note: "Избегайте кофеина после 18:00",
    risk: "Средний",
    color: "from-slate-200 to-slate-100",
  },
  {
    title: "Персональный план",
    badge: "Рекомендуемый",
    pressure: "123/82",
    pulse: 78,
    glucose: "6,3",
    sleep: "8.1",
    kcal: "1800 / 1800",
    breakfast: "Рисовая каша на миндальном молоке",
    snack: "Чиа-пудинг с манго",
    lunch: "Индейка с киноа и овощами",
    note: "Созвон с кардиологом в 12:00",
    risk: "Низкий",
    color: "from-blue-100 to-sky-50",
  },
];

function CompareCard({ plan }: { plan: (typeof compareData)[number] }) {
  return (
    <article
      className={`rounded-3xl border border-slate-200 bg-gradient-to-b ${plan.color} p-5 shadow-sm`}
    >
      <div className="mb-4 flex items-start justify-between">
        <div>
          <p className="text-xs text-slate-500">MedCare</p>
          <h2 className="text-xl font-semibold text-slate-900">{plan.title}</h2>
        </div>
        <span className="rounded-full bg-white px-3 py-1 text-xs font-medium text-blue-700">
          {plan.badge}
        </span>
      </div>

      <section className="mb-4 rounded-2xl bg-white p-4">
        <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-slate-800">
          <HeartPulse className="size-4 text-blue-500" /> Сегодня
        </h3>
        <div className="grid grid-cols-2 gap-3 text-sm">
          <Metric
            icon={<Activity className="size-4 text-blue-500" />}
            label="Давление"
            value={`${plan.pressure} мм рт. ст.`}
          />
          <Metric
            icon={<Sparkles className="size-4 text-indigo-500" />}
            label="Пульс"
            value={`${plan.pulse} уд/мин`}
          />
          <Metric
            icon={<Apple className="size-4 text-amber-500" />}
            label="Глюкоза"
            value={`${plan.glucose} ммоль/л`}
          />
          <Metric
            icon={<Moon className="size-4 text-teal-500" />}
            label="Сон"
            value={`${plan.sleep} / 10`}
          />
        </div>
      </section>

      <section className="mb-4 rounded-2xl bg-white p-4">
        <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-slate-800">
          <CalendarClock className="size-4 text-blue-500" /> План питания
        </h3>
        <p className="mb-2 text-xs text-slate-500">Калории: {plan.kcal}</p>
        <ul className="space-y-2 text-sm text-slate-700">
          <li>• Завтрак: {plan.breakfast}</li>
          <li>• Перекус: {plan.snack}</li>
          <li>• Обед: {plan.lunch}</li>
        </ul>
      </section>

      <section className="rounded-2xl bg-white p-4">
        <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-slate-800">
          <Brain className="size-4 text-blue-500" /> ИИ-заметки
        </h3>
        <p className="mb-2 text-sm text-slate-700">{plan.note}</p>
        <div className="flex items-center justify-between text-sm">
          <span className="text-slate-500">Риск инфаркта:</span>
          <span className="font-medium text-rose-500">{plan.risk}</span>
        </div>
      </section>
    </article>
  );
}

function Metric({
  icon,
  label,
  value,
}: {
  icon: ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-xl border border-slate-100 bg-slate-50 p-3">
      <p className="mb-1 flex items-center gap-1 text-xs text-slate-500">
        {icon}
        {label}
      </p>
      <p className="text-sm font-semibold text-slate-900">{value}</p>
    </div>
  );
}

export default function ComparisonPage() {
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 text-slate-900 md:px-10">
      <header className="mx-auto mb-6 flex w-full max-w-6xl items-center justify-between rounded-2xl bg-white px-5 py-4 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="rounded-full bg-blue-100 p-2 text-blue-600">
            <HeartPulse className="size-5" />
          </div>
          <div>
            <h1 className="text-xl font-bold">MedCare — экран сравнения</h1>
            <p className="text-sm text-slate-500">
              Сравнение двух сценариев лечения и питания
            </p>
          </div>
        </div>
        <div className="hidden items-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-500 md:flex">
          <User className="size-4" /> Алексей
          <ChevronRight className="size-4" />
          <Bell className="size-4" />
        </div>
      </header>

      <section className="mx-auto grid w-full max-w-6xl gap-4 md:grid-cols-2">
        {compareData.map((plan) => (
          <CompareCard key={plan.title} plan={plan} />
        ))}
      </section>
    </main>
  );
}
