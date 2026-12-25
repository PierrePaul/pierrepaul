<template>
  <figure class="cv">
    <div class="cv-controls">
      <fieldset class="cv-views">
        <legend>{{ all.look }}</legend>
        <div>
          <label v-for="(label, value) in { canvas: all.inCanvas, ...text.views }" :key="value">
            <input v-model="view" type="radio" :name="`${kind}-view`" :value="value"><span>{{ label }}</span>
          </label>
        </div>
      </fieldset>
      <div v-if="kind === 'schedule'" class="cv-today">
        <label for="schedule-day">{{ text.today }}</label>
        <output for="schedule-day">{{ todayText }}</output>
        <input id="schedule-day" v-model.number="day" type="range" min="0" max="21" :aria-valuetext="todayText">
      </div>
    </div>

    <div class="cv-window">
      <div class="cv-bar">
        <template v-if="editing">
          <span class="cv-history" aria-hidden="true">
            <svg v-for="icon in icons.history" :key="icon" class="od-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path :d="icon" /></svg>
          </span>
          <span class="cv-name"><b>{{ text.page }}</b><i>{{ all.published }}</i></span>
        </template>
        <span v-else class="cv-url">example.org{{ text.path }}</span>
      </div>
      <div class="cv-body">
        <div v-if="editing" class="cv-tools" aria-hidden="true">
          <svg v-for="icon in icons.tools" :key="icon" class="od-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path :d="icon" /></svg>
        </div>
        <div class="cv-stage">
          <div class="cv-page">
            <h4>{{ text.heading }}</h4>
            <p class="cv-lines">{{ text.body }}</p>
            <template v-for="([title, body], i) in text.items" :key="i">
              <div v-if="editing || statuses[i].on" class="cv-item" :class="{ 'is-selected': editing && i === selected }">
                <template v-if="editing">
                  <span class="cv-tag" aria-hidden="true">{{ text.component }}</span>
                  <span class="cv-badge" :data-tone="statuses[i].tone">{{ statuses[i].text }}</span>
                </template>
                <div class="cv-content" :class="`cv-${kind}-${i}`"><strong>{{ title }}</strong><p>{{ body }}</p></div>
                <button v-if="editing" class="cv-pick" type="button" :aria-label="`${all.select} ${text.component}, ${title}`" :aria-pressed="i === selected" @click="selected = i" />
              </div>
            </template>
          </div>
        </div>
        <div v-if="editing" class="cv-panel" role="group" :aria-label="all.settings">
          <p class="cv-panel-title">{{ all.settings }}</p>
          <p class="cv-panel-for">{{ text.component }}: {{ text.items[selected][0] }}</p>
          <template v-if="kind === 'schedule'">
            <div v-for="key in ['pub', 'unpub']" :key="key" class="cv-field">
              <label :for="`schedule-${key}`">{{ text[key] }}</label>
              <input :id="`schedule-${key}`" v-model="items[selected][key]" type="datetime-local" :aria-describedby="`schedule-${key}-help`">
              <p :id="`schedule-${key}-help`">{{ text[`${key}Help`] }}</p>
            </div>
          </template>
          <template v-else>
            <div class="cv-field">
              <label for="roles-role">{{ text.role }}</label>
              <select id="roles-role" v-model="items[selected].role" aria-describedby="roles-role-help">
                <option value="">{{ text.all }}</option>
                <option v-for="(name, value) in text.names" :key="value" :value="value">{{ name }}</option>
              </select>
              <p id="roles-role-help">{{ text.roleHelp }}</p>
            </div>
            <div class="cv-field">
              <label class="cv-toggle"><input v-model="items[selected].hide" type="checkbox" role="switch" aria-describedby="roles-hide-help"><span>{{ text.hide }}</span></label>
              <p id="roles-hide-help">{{ text.hideHelp }}</p>
            </div>
          </template>
        </div>
      </div>
    </div>
    <p class="sr-only" role="status">{{ announcement }}</p>
    <figcaption class="meta">{{ all.note }}</figcaption>
  </figure>
</template>

<script setup>
// A small recreation of the Drupal Canvas editor, for the two modules on the homepage.
const props = defineProps({ kind: { type: String, required: true } }) // schedule or roles
const { locale } = useI18n()

const icons = {
  history: ['M12 3c3 4 6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 3-7 6-11z', 'M9 14 4 9l5-5M4 9h10a6 6 0 0 1 0 12h-3', 'm15 14 5-5-5-5M20 9H10a6 6 0 0 0 0 12h3'],
  tools: ['M12 5v14M5 12h14', 'm12 3 9 5-9 5-9-5zM3 13l9 5 9-5', 'm8 7-5 5 5 5M16 7l5 5-5 5', 'M6 3h8l4 4v14H6zM9 12h6M9 16h6'],
}

const all = computed(() => canvasText[locale.value])
const text = computed(() => all.value[props.kind])

const view = ref('canvas')
const selected = ref(0)
const day = ref(8)
const items = ref(props.kind === 'schedule'
  ? [{ pub: '2026-12-23T00:00', unpub: '2027-01-04T08:00' }, { pub: '2027-01-04T08:00', unpub: '' }]
  : [{ role: 'anonymous', hide: false }, { role: 'member', hide: false }, { role: 'editor', hide: false }])
const editing = computed(() => view.value === 'canvas')

// "Today" is simulated, from December 18, 2026. It starts on the 26th.
const today = computed(() => new Date(2026, 11, 18 + day.value, 12))
const todayText = computed(() => today.value.toLocaleDateString(all.value.locale, { weekday: 'long', day: 'numeric', month: 'long' }))

const stamp = (value) => {
  const d = new Date(value)
  const two = n => String(n).padStart(2, '0')
  const french = locale.value === 'fr'
  const weekday = d.toLocaleDateString(all.value.locale, { weekday: 'short' }).replace('.', '')
  const [a, b] = french ? [d.getDate(), d.getMonth() + 1] : [d.getMonth() + 1, d.getDate()]
  return `${weekday}${french ? '' : ','} ${two(a)}/${two(b)}/${d.getFullYear()} - ${two(d.getHours())}:${two(d.getMinutes())}`
}

// The badge text, its colour, and whether a visitor gets the content.
const roleStatus = ({ role, hide }) => {
  const name = text.value.names[role]
  const label = !role ? text.value.everyone : hide ? text.value.from(name) : text.value.only(name)
  return { text: label, tone: 'role', on: !role || (view.value === role) !== hide }
}
const scheduleStatus = (item) => {
  const now = today.value
  const pub = item.pub && new Date(item.pub)
  const unpub = item.unpub && new Date(item.unpub)
  if (!pub && !unpub) return { text: text.value.none, tone: 'none', on: true }
  if (pub && unpub && unpub <= pub) return { text: text.value.never, tone: 'off', on: false }
  if (pub && now < pub) return { text: text.value.hiddenUntil + stamp(item.pub), tone: 'off', on: false }
  if (unpub && now >= unpub) return { text: text.value.hiddenSince + stamp(item.unpub), tone: 'off', on: false }
  return { text: unpub ? text.value.shownUntil + stamp(item.unpub) : text.value.open, tone: 'on', on: true }
}
const statuses = computed(() => items.value.map(props.kind === 'schedule' ? scheduleStatus : roleStatus))

const announcement = computed(() => {
  if (editing.value) return statuses.value[selected.value].text
  const visible = text.value.items.filter((_, i) => statuses.value[i].on).map(([title]) => title)
  return `${all.value.nowShown}: ${visible.join(', ') || all.value.nothing}`
})
</script>
