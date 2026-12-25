<template>
  <v-container>
    <v-row>
      <v-col cols="12" align="center">
        <h1 id="top" class="text-h1">{{ $t("index.title") }}</h1>
      </v-col>
    </v-row>
    <v-row>
      <v-col cols="12" align="center">
        <h2 id="blog" class="text-h2">{{ $t('index.latest') }}</h2>
      </v-col>
      <v-col cols="12" md="6" lg="4" v-for="article in articles" :key="article.slug">
        <IndexBlog :article="article" />
      </v-col>
    </v-row>
    <v-row>
      <v-col cols="12" align="center">
        <h2 id="expertise" class="text-h2">Expertise</h2>
      </v-col>
      <v-col cols="12" md="4" sm="6" class="text-center">
        <IndexExpertise title="PHP" subtitle="Drupal 7/8/9/10/11">
          <img src="~/assets/drupal.svg" />
        </IndexExpertise>
      </v-col>
      <v-col cols="12" md="4" sm="6" class="text-center">
        <IndexExpertise title="Python" subtitle="Django, Wagtail">
          <img src="~/assets/django.svg" />
        </IndexExpertise>
      </v-col>
      <v-col cols="12" md="4" sm="6" class="text-center">
        <IndexExpertise title="DevOps/CI" subtitle="Docker, docker-compose, Gitlab/Github/Bitbucket and even Azure DevOps pipelines">
          <img src="~/assets/docker.svg" />
        </IndexExpertise>
      </v-col>
    </v-row>
    <v-row>
      <v-col cols="12" align="center">
        <h2 id="projects" class="text-h2">{{ $t('index.projects.title') }}</h2>
      </v-col>
      <v-col cols="12" sm="6" lg="4">
        <Project name="BAnQ" :description="$t('index.projects.banq')" image="banq.png" link="https://www.banq.qc.ca" />
      </v-col>
      <v-col cols="12" sm="6" lg="4">
        <Project name="INSPQ" :description="$t('index.projects.inspq')" image="inspq.png" link="https://www.inspq.qc.ca" />
      </v-col>
      <v-col cols="12" sm="6" lg="4">
        <Project name="COVID Alert Portal" :description="$t('index.projects.covidalert')" image="covidalert-portal.png" link="https://github.com/cds-snc/covid-alert-portal" />
      </v-col>
    </v-row>
    <v-row>
      <v-col cols="12">
        <h2 id="me" class="text-h2">{{$t('index.me')}}</h2>
      </v-col>
      <v-col cols="12" v-if="locale === 'en'" class="text-body-1">
        <p>As said earlier, I started off as a web developer, following CEGEP, where I studied "informatique de gestion" and then one year at the ETS. After my two first years as a professional web developer, I started getting really interested in system administration. This attraction helped me get a better understanding of the low level packages that would be used later on to deliver faster, more responsive web applications.</p>
        <p>From June 2013 to November 2016, I've been the main Sysadmin at Pheromone, managing a not so small cluster of servers. Some being VMWare, others being OpenVZ contexts while others were Amazon EC2.</p>
        <p>From November 2016 to May 2018, I was promoted CTO to a new Pheromone subentity named StudioQi, focused on creating games.</p>
        <p>Between August 2018 up to 2019, I have been working with Francois Viens on multiple (and very cool contracts), like Dis-Moi or TradeSpecifix.</p>
        <p>In 2019, with Edouard and Francois, we decided to create a new company, called FIXRS, where developers no longer need to choose between family and work.</p>
        <p>In 2024, I decide to leave the entrepreneur world to join full time the <a href="https://www.banq.qc.ca">BAnQ</a> team full time, as a Drupal team lead.</p>
      </v-col>
      <v-col cols="12" v-if="locale === 'fr'" class="text-body-1">
        <p>J'ai commencé ma carrière en tant que développeur web, suivant ma formation en informatique de gestion au collège de Maisonneuve et d'une année à l'ETS en génie informatique.</p>
        <p>Après mes deux premières années, j'ai commencé à m'intéresser sérieusement à l'administration de système.</p>
        <p>Cette attirance soudaine venait principalement du besoin de rendre mes applications PHP plus rapides et par le fait même, plus agréables.</p>
        <p>De 2014 à 2016, j'ai travaillé en tant qu'administrateur système (sysadmin) pour gérer un parc informatique assez important chez Phéromone.</p>
        <p>En 2016, lors de l'ouverture de StudioQi, une sous entité de Phéromone, j'ai été promus au poste de CTO pour gérer l'équipe d'une vinghtaine de personnes.</p>
        <p>À l'été 2018, j'ai décidé de quitté StudioQi pour me joindre à Francois Viens, pour travailler sur le mandat de Dis-Moi, qui essait de prévenir le suicide chez les jeunes de 12-18 ans.</p>
        <p>Début 2019, avec Francois et Édouard, nous avons créer une nouvelle compagnie nommée FIXRS, où les développeurs n'ont plus à choisir entre famille et boulot.</p>
        <p>En 2024 je décide de quitter l'aventure de l'entreprenariat pour me joindre à temps plein à <a href="https://www.banq.qc.ca">BAnQ</a> en tant que responsable technique, spécialiste Drupal.</p>
      </v-col>
    </v-row>
    <v-row>
      <v-col>
        <h2 id="contact" class="text-h2">{{$t('index.contact')}}</h2>
      </v-col>
      <v-col cols="12" v-if="locale === 'fr'" class="text-body-1">
        <p>Vous pouvez me contacter via info[@]pierre-paul.com (<a href="/pierrepaul.pgp" target="_blank">clef PGP</a>) ou via <a href="https://www.linkedin.com/in/pierrepaull/" target="_blank">LinkedIn</a>.</p>
        <p>Pour mon courriel professionnel, pp.lefebvre[@]banq.qc.ca <a href="/banq.pgp" target="_blank">ma clef est ici</a>.</p>
        <p>Ou encore via <a rel="me" href="https://mastodon.social/@pierrepaul">Mastodon</a>.</p>
      </v-col>
      <v-col cols="12" v-if="locale === 'en'" class="text-body-1">
        <p>You can contact me via info[@]pierre-paul.com (<a href="/pierrepaul.pgp" target="_blank">PGP key</a>) or via <a href="https://www.linkedin.com/in/pierrepaull/" target="_blank">LinkedIn</a>.</p>
        <p>For my professional email pp.lefebvre[@]banq.qc.ca you can get my <a href="/banq.pgp" target="_blank">PGP key here</a>.</p>
        <p>Or on <a rel="me" href="https://mastodon.social/@pierrepaul">Mastodon</a>.</p>
      </v-col>
    </v-row>
    <v-row>
      <v-col cols="12" class="text-center text-caption text-medium-emphasis">
        v{{ version }}
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
const { locale, t } = useI18n()
usePageSeo({ description: t('seo.home') })
const version = useRuntimeConfig().public.version.slice(0, 7)
const { data: articles } = await useAsyncData(`articles-${locale.value}`, async () => {
  const result = await queryContent('blog')
    .where({ status: 'published', language: locale.value })
    .sort({ date: -1 })
    .only(['title', 'slug', 'date', 'summary', 'description', 'cover'])
    .limit(3)
    .find()
  return result
})
</script>

<style scoped>
.text-h1 {
  font-size: 6rem !important;
  font-weight: 300;
  padding: 0;
}
.text-h2 {
  font-size: 3rem !important;
  font-weight: 300;
  padding: 0;
}
</style>
