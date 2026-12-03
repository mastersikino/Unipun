import React from 'react';
import { motion } from 'motion/react';
import { Globe2, Target, HeartHandshake, ShieldCheck, Leaf, Users, Scale, Network } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export function About() {
  const { language } = useLanguage();

  return (
    <div className="pt-48 pb-24 min-h-screen bg-slate-50">
      <div className="max-w-4xl mx-auto px-6 md:px-8 space-y-16">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <h1 className="font-display text-4xl md:text-5xl font-bold text-slate-900 mb-6" style={{ fontFamily: '"Times New Roman", Times, serif' }}>United Nature International Peace UNIPUN Canada</h1>
          <p className="text-accent font-medium text-lg md:text-xl italic">
            {language === 'fr' ? '"Humanité • Paix • Développement Durable"' : '"Humanity • Peace • Sustainable Development"'}
          </p>
        </motion.div>

        {/* About */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="prose prose-invert prose-slate max-w-none space-y-6"
        >
          <h2 className="text-3xl font-display font-bold text-slate-900 flex items-center gap-4">
            <Globe2 className="text-secondary" /> {language === 'fr' ? 'À propos de UNIPUN Canada' : 'About UNIPUN Canada'}
          </h2>
          <p className="text-slate-600 text-lg leading-relaxed" style={{ fontFamily: '"Times New Roman", Times, serif' }}>
            {language === 'fr'
              ? 'United Nature International Peace UNIPUN Canada est une organisation à but non lucratif constituée en société sous le régime fédéral, engagée à faire progresser l\'humanité, la paix, la dignité humaine, la responsabilité environnementale et le développement durable.'
              : 'United Nature International Peace UNIPUN Canada is a federally incorporated non-profit organization committed to advancing humanity, peace, human dignity, environmental responsibility, and sustainable development.'}
          </p>
          <p className="text-slate-600 text-lg leading-relaxed">
            {language === 'fr'
              ? 'L\'organisation sert de plateforme de collaboration entre les individus, les communautés, les institutions, les gouvernements et les partenaires internationaux afin de favoriser un monde plus pacifique, inclusif, équitable et durable.'
              : 'The organization serves as a platform for collaboration among individuals, communities, institutions, governments, and international partners to foster a more peaceful, inclusive, equitable, and sustainable world.'}
          </p>
          <p className="text-slate-600 text-lg leading-relaxed">
            {language === 'fr'
              ? 'Par l\'éducation, le plaidoyer, les initiatives humanitaires, le développement du leadership, la gérance de l\'environnement, l\'engagement communautaire et les partenariats stratégiques, UNIPUN Canada s\'efforce d\'autonomiser les communautés et de promouvoir une transformation sociale positive aux niveaux local, national et mondial.'
              : 'Through education, advocacy, humanitarian initiatives, leadership development, environmental stewardship, community engagement, and strategic partnerships, UNIPUN Canada works to empower communities and promote positive social transformation at local, national, and global levels.'}
          </p>
        </motion.div>

        {/* Mission & Vision Stacked */}
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="space-y-12 bg-white border border-slate-200 p-8 md:p-12 rounded-3xl shadow-sm"
        >
          {/* Vision Section */}
          <div className="space-y-6">
            <h4 className="text-3xl font-display font-bold text-slate-900 border-b border-slate-200 pb-4">
              {language === 'fr' ? 'Vision' : 'Vision'}
            </h4>
            <div className="border-l-[4px] border-[#00a2ff] pl-6 md:pl-8 py-2 my-4">
              <blockquote className="text-lg md:text-xl italic text-slate-700 leading-relaxed font-medium">
                {language === 'fr'
                  ? '"Tous les êtres humains naissent libres, égaux en naissance, en dignité et en droits. Ils doivent être rationnels et consciencieux. Et agir les uns sur les autres dans un esprit de fraternité. L\'organisation s\'engage à fournir les ressources nécessaires pour que cela se produise, à sauvegarder les droits de l\'homme dans le monde entier et à promouvoir la paix et la culture entre les nations."'
                  : '"All human beings are born free, equal in birth, dignity and rights. They must be rational and conscientious. And act on each other with a sense of brotherhood. It is committed to providing the resources needed to make this happen, and to safeguard the human rights of people around the world and to promote peace and culture between nations."'}
              </blockquote>
            </div>
            <div className="space-y-4 px-2">
              <p className="text-slate-600 leading-loose text-base md:text-lg">
                {language === 'fr'
                  ? 'Nous nous tenons aux côtés des victimes et des militants pour prévenir la discrimination, défendre la liberté politique, veiller à ce que tous les êtres humains vivent une vie égale, protéger les personnes contre les traitements inhumains en temps de guerre, créer un environnement pacifique et apporter l\'aide nécessaire aux personnes.'
                  : 'We stand with the victims and activists to prevent discrimination, to uphold political freedom, to ensure that all human beings live an equal life, to protect the people from being treated inhumanely during wartime, to create a peaceful environment, and to render necessary assistance to the people.'}
              </p>
              <p className="text-slate-600 leading-loose text-base md:text-lg">
                {language === 'fr'
                  ? 'Ceux qui abusent des ressources humaines doivent nous rendre des comptes. Nous conseillons aux gouvernements et aux personnes au pouvoir de mettre fin aux pratiques abusives et de respecter le droit international des droits de l\'homme. Nous exhortons le public et la communauté internationale à soutenir la réponse de tous à la cause humanitaire. Éduquer les gens sur la durabilité du développement économique et la rendre claire et affirmative par la sensibilisation pour réduire et éradiquer la pauvreté dans ce monde.'
                  : 'Those who abuse human resources must hold us accountable. We advise governments and those in power to end abusive practices and respect international human rights law. We urge the public and the international community to support the response of all to the humanitarian cause. To educate the people about the sustainability of economic development and to make it clear and affirmative through awareness to reduce poverty and eradicate poverty in this world.'}
              </p>
            </div>
          </div>

          {/* Mission Section */}
          <div className="space-y-6 pt-6">
            <h4 className="text-3xl font-display font-bold text-slate-900 border-b border-slate-200 pb-4">
              {language === 'fr' ? 'Mission' : 'Mission'}
            </h4>
            <p className="text-slate-800 font-semibold text-lg md:text-xl leading-relaxed px-2">
              {language === 'fr' ? 'Maintenir la Sécurité pour la Paix Internationale et le Développement Économique' : 'Maintaining Security for International Peace and Economic Development'}
            </p>

            <div className="space-y-8 px-2 mt-8">
              <div>
                <h3 className="text-xl font-bold text-slate-800 mb-3">
                  {language === 'fr' ? 'Paix Mondiale et Prévention des Conflits' : 'Global Peace & Conflict Prevention'}
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  {language === 'fr'
                    ? 'Se concentre sur la fourniture de conseils en matière de développement économique, la protection des ressources sociales, l\'amélioration des moyens de subsistance et la création de conditions pacifiques pour éviter les conflits dans le monde.'
                    : 'Focuses on providing advice on economic development, protection of social resources, improvement of livelihoods and creation of peaceful conditions to avoid conflicts around the world.'}
                </p>
              </div>

              <div>
                <h3 className="text-xl font-bold text-slate-800 mb-3">
                  {language === 'fr' ? 'Inspiration Humanitaire' : 'Humanitarian Inspiration'}
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  {language === 'fr'
                    ? 'Cherche à inspirer avec le souci de construire la paix d\'une manière humanitaire.'
                    : 'Seeks to inspire with a concern for building peace in a humanitarian way.'}
                </p>
              </div>

              <div>
                <h3 className="text-xl font-bold text-slate-800 mb-3">
                  {language === 'fr' ? 'Développement Socio-Économique' : 'Socio-Economic Development'}
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  {language === 'fr'
                    ? 'Construire la paix et le développement socio-économique, éradiquer la pauvreté, créer des communautés qui peuvent se développer dans l\'unité, fournir des conseils et de l\'aide, et créer et mettre en œuvre un monde pacifique sans guerre.'
                    : 'To build peace and socio-economic development, to eradicate poverty, to create communities that can grow in unity, to provide advice and assistance and to create and implement a peaceful world without war.'}
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Core Values */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-display font-bold text-slate-900 mb-8 border-b border-slate-200 pb-4">
            {language === 'fr' ? 'VALEURS FONDAMENTALES' : 'CORE VALUES'}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {(language === 'fr' ? [
              { title: "Innovation", desc: "Pensée avant-gardiste, planification et repousser nos limites." },
              { title: "Honnêteté", desc: "Dans ce que nous faisons, disons et pensons : intégrité et harmonie avec l'intégrité." },
              { title: "Plaisir", desc: "Quoi que vous fassiez, amusez-vous de manière responsable." },
              { title: "Respect", desc: "Ce que vous attendez comme traitement : traitez les autres mieux que vous." },
              { title: "Passion", desc: "Enthousiasme réussi, désir et engagement." },
              { title: "Qualité", desc: "En fournissant un service et une aide humanitaire, nous sommes fiers de nous tenir à vos côtés." },
              { title: "Travail d'équipe", desc: "Donner l'égalité à tous les genres, gagnons tous ensemble." },
              { title: "Prospérer", desc: "Avec nous dans notre travail humanitaire avec la diversité de tous ceux qui voyagent Pour la croissance et le développement en collaboration L'engagement mène au succès." }
            ] : [
              { title: "Innovation", desc: "Forward thinking, planning and ours expanding boundaries." },
              { title: "Honesty", desc: "In what we do, say, and think Integrity and harmony with integrity." },
              { title: "Fun", desc: "Do whatever you do Have fun responsibly too." },
              { title: "Respect", desc: "What you expect to be treated Treat others better than you." },
              { title: "Passion", desc: "Successful enthusiasm, desire and commitment." },
              { title: "Quality", desc: "In providing service and humanitarian assistance we are proud to stand with You." },
              { title: "Teamwork", desc: "Giving equality to all gender let's all win together." },
              { title: "Thrive", desc: "With us in our humanitarian work with the diversity of everyone who travels For growth and development in collaboration Commitment leads to success." }
            ]).map((value, i) => (
              <div key={i} className="flex items-start gap-4 bg-white p-5 rounded-xl border border-slate-200">
                <Leaf className="w-5 h-5 text-secondary shrink-0 mt-1" />
                <div>
                  <span className="text-slate-700 font-bold block mb-1">{value.title}</span>
                  <span className="text-slate-600 text-sm leading-relaxed">{value.desc}</span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Objectives */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-display font-bold text-slate-900 mb-8 border-b border-slate-200 pb-4 flex items-center gap-4">
            <Scale className="text-accent" /> {language === 'fr' ? 'Objectifs' : 'Objectives'}
          </h2>
          <ul className="space-y-4">
            {(language === 'fr' ? [
              "Promouvoir la paix, l'harmonie, le dialogue et la compréhension mutuelle entre les individus et les communautés.",
              "Faire progresser les initiatives de développement social, économique et environnemental durable.",
              "Favoriser le développement du leadership, la responsabilité civique et l'engagement communautaire, en particulier chez les jeunes.",
              "Soutenir des programmes éducatifs qui promeuvent les droits de l'homme, la sensibilisation à l'environnement, la consolidation de la paix et la citoyenneté mondiale.",
              "Établir des partenariats avec des organisations locales, nationales et internationales poursuivant des objectifs humanitaires et de développement communs.",
              "Aider les populations vulnérables et mal desservies par le biais d'activités de proximité, de soutien humanitaire et d'initiatives communautaires.",
              "Contribuer à la réalisation des Objectifs de Développement Durable (ODD) des Nations Unies."
            ] : [
              "Promote peace, harmony, dialogue, and mutual understanding among individuals and communities.",
              "Advance sustainable social, economic, and environmental development initiatives.",
              "Foster leadership development, civic responsibility, and community engagement, particularly among youth.",
              "Support educational programs that promote human rights, environmental awareness, peacebuilding, and global citizenship.",
              "Build partnerships with local, national, and international organizations pursuing shared humanitarian and development goals.",
              "Assist vulnerable and underserved populations through outreach, humanitarian support, and community-based initiatives.",
              "Contribute to the achievement of the United Nations Sustainable Development Goals (SDGs)."
            ]).map((obj, i) => (
             <li key={i} className="flex items-start gap-4">
                <div className="w-2 h-2 rounded-full bg-accent mt-2 shrink-0" />
                <p className="text-slate-600 leading-relaxed">{obj}</p>
             </li>
            ))}
          </ul>
        </motion.div>

        {/* Areas of Activity */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white border border-slate-200 p-8 md:p-12 rounded-3xl"
        >
          <h2 className="text-3xl font-display font-bold text-slate-900 mb-8 flex items-center gap-4">
             <Target className="text-secondary" /> {language === 'fr' ? 'Domaines d\'Activité' : 'Areas of Activity'}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8">
            {(language === 'fr' ? [
              "Consolidation de la Paix et Résolution des Conflits",
              "Développement Communautaire",
              "Protection de l'Environnement et Durabilité",
              "Leadership et Autonomisation des Jeunes",
              "Droits de l'Homme et Éducation Civique",
              "Programmes Éducatifs et Sensibilisation du Public",
              "Assistance Humanitaire et Bien-être Social",
              "Dialogue Culturel et Interculturel",
              "Coopération Internationale et Partenariats",
              "Initiatives de Développement Durable"
            ] : [
              "Peacebuilding and Conflict Resolution",
              "Community Development",
              "Environmental Protection and Sustainability",
              "Youth Leadership and Empowerment",
              "Human Rights and Civic Education",
              "Educational and Public Awareness Programs",
              "Humanitarian Assistance and Social Welfare",
              "Cultural and Intercultural Dialogue",
              "International Cooperation and Partnerships",
              "Sustainable Development Initiatives"
            ]).map((area, i) => (
              <div key={i} className="flex items-center gap-3">
                <ShieldCheck className="w-5 h-5 text-slate-500 shrink-0" />
                <span className="text-slate-700">{area}</span>
              </div>
            ))}
          </div>
        </motion.div>



      </div>
    </div>
  );
}
