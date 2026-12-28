import DefaultTheme from 'vitepress/theme'
import Layout from './Layout.vue'
import SeriesGrid from './components/SeriesGrid.vue'
import StatsRow from './components/StatsRow.vue'
import LibraryGrid from './components/LibraryGrid.vue'
import TagsExplorer from './components/TagsExplorer.vue'
import SubmissionForm from './components/SubmissionForm.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ app }) {
    app.component('SeriesGrid', SeriesGrid)
    app.component('StatsRow', StatsRow)
    app.component('LibraryGrid', LibraryGrid)
    app.component('TagsExplorer', TagsExplorer)
    app.component('SubmissionForm', SubmissionForm)
  },
}
