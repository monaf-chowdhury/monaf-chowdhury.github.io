// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-publications",
          title: "publications",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-resume",
          title: "resume",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/assets/pdf/resume.pdf";
          },
        },{id: "nav-projects",
          title: "projects",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "post-a-post-with-plotly-js",
        
          title: "a post with plotly.js",
        
        description: "this is what included plotly.js code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/sample-posts/2025/03/26/plotly.html";
          
        },
      },{id: "post-a-post-with-image-galleries",
        
          title: "a post with image galleries",
        
        description: "this is what included image galleries could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/sample-posts/2024/12/04/photo-gallery.html";
          
        },
      },{id: "post-a-post-with-tabs",
        
          title: "a post with tabs",
        
        description: "this is what included tabs in a post could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/sample-posts/2024/05/01/tabs.html";
          
        },
      },{id: "post-a-post-with-typograms",
        
          title: "a post with typograms",
        
        description: "this is what included typograms code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/sample-posts/2024/04/29/typograms.html";
          
        },
      },{id: "post-a-post-that-can-be-cited",
        
          title: "a post that can be cited",
        
        description: "this is what a post that can be cited looks like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/sample-posts/2024/04/28/post-citation.html";
          
        },
      },{id: "post-a-post-with-pseudo-code",
        
          title: "a post with pseudo code",
        
        description: "this is what included pseudo code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/sample-posts/2024/04/15/pseudocode.html";
          
        },
      },{id: "post-a-post-with-code-diff",
        
          title: "a post with code diff",
        
        description: "this is how you can display code diffs",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/sample-posts/2024/01/27/code-diff.html";
          
        },
      },{id: "post-a-post-with-advanced-image-components",
        
          title: "a post with advanced image components",
        
        description: "this is what advanced image components could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/sample-posts/2024/01/27/advanced-images.html";
          
        },
      },{id: "post-a-post-with-vega-lite",
        
          title: "a post with vega lite",
        
        description: "this is what included vega lite code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/sample-posts/2024/01/27/vega-lite.html";
          
        },
      },{id: "post-a-post-with-geojson",
        
          title: "a post with geojson",
        
        description: "this is what included geojson code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/sample-posts/2024/01/26/geojson-map.html";
          
        },
      },{id: "post-a-post-with-echarts",
        
          title: "a post with echarts",
        
        description: "this is what included echarts code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/sample-posts/2024/01/26/echarts.html";
          
        },
      },{id: "post-a-post-with-chart-js",
        
          title: "a post with chart.js",
        
        description: "this is what included chart.js code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/sample-posts/2024/01/26/chartjs.html";
          
        },
      },{id: "post-a-post-with-tikzjax",
        
          title: "a post with TikZJax",
        
        description: "this is what included TikZ code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/sample-posts/2023/12/12/tikzjax.html";
          
        },
      },{id: "post-a-post-with-bibliography",
        
          title: "a post with bibliography",
        
        description: "an example of a blog post with bibliography",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/sample-posts/2023/07/12/post-bibliography.html";
          
        },
      },{id: "post-a-post-with-jupyter-notebook",
        
          title: "a post with jupyter notebook",
        
        description: "an example of a blog post with jupyter notebook",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/sample-posts/2023/07/04/jupyter-notebook.html";
          
        },
      },{id: "post-a-post-with-custom-blockquotes",
        
          title: "a post with custom blockquotes",
        
        description: "an example of a blog post with custom blockquotes",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/sample-posts/2023/05/12/custom-blockquotes.html";
          
        },
      },{id: "post-a-post-with-table-of-contents-on-a-sidebar",
        
          title: "a post with table of contents on a sidebar",
        
        description: "an example of a blog post with table of contents on a sidebar",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/sample-posts/2023/04/25/sidebar-table-of-contents.html";
          
        },
      },{id: "post-a-post-with-audios",
        
          title: "a post with audios",
        
        description: "this is what included audios could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/sample-posts/2023/04/25/audios.html";
          
        },
      },{id: "post-a-post-with-videos",
        
          title: "a post with videos",
        
        description: "this is what included videos could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/sample-posts/2023/04/24/videos.html";
          
        },
      },{id: "post-displaying-beautiful-tables-with-bootstrap-tables",
        
          title: "displaying beautiful tables with Bootstrap Tables",
        
        description: "an example of how to use Bootstrap Tables",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/sample-posts/2023/03/20/tables.html";
          
        },
      },{id: "post-a-post-with-table-of-contents",
        
          title: "a post with table of contents",
        
        description: "an example of a blog post with table of contents",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/sample-posts/2023/03/20/table-of-contents.html";
          
        },
      },{id: "post-a-post-with-giscus-comments",
        
          title: "a post with giscus comments",
        
        description: "an example of a blog post with giscus comments",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/sample-posts/external-services/2022/12/10/giscus-comments.html";
          
        },
      },{id: "post-a-post-with-redirect",
        
          title: "a post with redirect",
        
        description: "you can also redirect to assets like pdf",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/assets/pdf/example_pdf.pdf";
          
        },
      },{id: "post-a-post-with-diagrams",
        
          title: "a post with diagrams",
        
        description: "an example of a blog post with diagrams",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/2021/07/04/diagrams.html";
          
        },
      },{id: "post-a-distill-style-blog-post",
        
          title: "a distill-style blog post",
        
        description: "an example of a distill-style blog post and main elements",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/2021/05/22/distill.html";
          
        },
      },{id: "post-a-post-with-twitter",
        
          title: "a post with twitter",
        
        description: "an example of a blog post with twitter",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/sample-posts/external-services/2020/09/28/twitter.html";
          
        },
      },{id: "post-a-post-with-disqus-comments",
        
          title: "a post with disqus comments",
        
        description: "an example of a blog post with disqus comments",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/sample-posts/external-services/2015/10/20/disqus-comments.html";
          
        },
      },{id: "post-a-post-with-math",
        
          title: "a post with math",
        
        description: "an example of a blog post with some math",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/sample-posts/2015/10/20/math.html";
          
        },
      },{id: "post-a-post-with-code",
        
          title: "a post with code",
        
        description: "an example of a blog post with some code",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/sample-posts/2015/07/15/code.html";
          
        },
      },{id: "post-a-post-with-images",
        
          title: "a post with images",
        
        description: "this is what included images could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/sample-posts/2015/05/15/images.html";
          
        },
      },{id: "post-a-post-with-formatting-and-links",
        
          title: "a post with formatting and links",
        
        description: "march &amp; april, looking forward to summer",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/sample-posts/2015/03/15/formatting-and-links.html";
          
        },
      },{id: "books-the-godfather",
          title: 'The Godfather',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the_godfather.html";
            },},{id: "news-my-paper-titled-fft-uavnet-fft-based-human-action-recognition-for-drone-surveillance-system-got-accepted-to-the-5th-ieee-international-conference-on-sustainable-technologies-for-industry-5-0-sti-conference",
          title: 'My paper titled FFT-UAVNet: FFT Based Human Action Recognition for Drone Surveillance System...',
          description: "",
          section: "News",},{id: "news-graduated-from-university-of-dhaka-bangladesh-with-a-bsc-in-robotics-amp-amp-mechatronics-engineering-report",
          title: 'Graduated from University of Dhaka, Bangladesh with a BSc. in Robotics &amp;amp;amp; Mechatronics...',
          description: "",
          section: "News",},{id: "news-our-work-on-stillbirth-prevention-got-another-year-of-funding-extension-worth-1m-by-wellcome-leap-in-utero",
          title: 'Our work on stillbirth prevention got another year of funding extension worth $1M...',
          description: "",
          section: "News",},{id: "news-my-journal-paper-titled-u-actionnet-dual-pathway-fourier-networks-with-region-of-interest-module-for-efficient-action-recognition-in-uav-surveillance-based-on-my-fourth-year-thesis-work-has-been-published-in-ieee-access",
          title: 'My journal paper titled U-ActionNet: Dual-Pathway Fourier Networks with Region-of-Interest Module for Efficient...',
          description: "",
          section: "News",},{id: "news-my-paper-titled-t3time-tri-modal-time-series-forecasting-via-adaptive-multi-head-alignment-and-residual-fusion-got-accepted-for-a-poster-at-aaai-39-26",
          title: 'My paper titled T3Time: Tri-Modal Time Series Forecasting via Adaptive Multi-Head Alignment and...',
          description: "",
          section: "News",},{id: "news-my-paper-titled-lagea-language-guided-embodied-agents-for-robotic-manipulation-got-accepted-for-a-poster-at-icml-39-26",
          title: 'My paper titled LAGEA: Language Guided Embodied Agents for Robotic Manipulation got accepted...',
          description: "",
          section: "News",},{id: "news-submitted-two-papers-to-iclr-39-27-gtrl-grounding-divide-and-conquer-value-learning-with-temporal-differences-and-do-better-goal-representations-improve-goal-conditioned-reinforcement-learning",
          title: 'Submitted two papers to ICLR &amp;#39;27: GTRL: Grounding Divide-and-Conquer Value Learning with Temporal...',
          description: "",
          section: "News",},{id: "news-submitted-two-papers-to-aistats-39-27-kernelized-parameter-sensitivity-atlases-for-amortized-conditional-interpretability-code-and-certifying-whether-to-adapt-baseline-relative-pac-bayes-mmd-guarantees-for-test-time-adaptation",
          title: 'Submitted two papers to AISTATS &amp;#39;27: Kernelized Parameter Sensitivity Atlases for Amortized Conditional...',
          description: "",
          section: "News",},{id: "news-submitted-our-journal-paper-from-the-wellcome-leap-in-utero-project-a-noise-tolerant-wearable-device-for-unsupervised-in-home-monitoring-of-fetal-movements-to-information-fusion",
          title: 'Submitted our journal paper from the Wellcome Leap In Utero project, A Noise-Tolerant...',
          description: "",
          section: "News",},{id: "news-submitted-four-papers-to-cvpr-39-27-contingency-planning-with-latent-world-models-under-irreversible-outcomes-graph-anchors-training-free-long-horizon-planning-with-latent-world-models-sample-many-score-one-best-of-k-can-misrank-video-world-models-and-what-if-surg-generating-counterfactual-tool-tissue-interaction-in-laparoscopic-surgery",
          title: 'Submitted four papers to CVPR &amp;#39;27: Contingency Planning with Latent World Models under...',
          description: "",
          section: "News",},{id: "news-our-paper-beyond-visible-evidence-open-world-amodal-counting-under-spatial-occlusion-got-accepted-to-wacv-39-27",
          title: 'Our paper Beyond Visible Evidence: Open-World Amodal Counting Under Spatial Occlusion got accepted...',
          description: "",
          section: "News",},{id: "projects-human-robot-interaction",
          title: 'Human–Robot Interaction',
          description: "",
          section: "Projects",handler: () => {
              window.location.href = "/projects/5_project.html";
            },},{id: "projects-project-7",
          title: 'project 7',
          description: "with background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/7_project.html";
            },},{id: "projects-project-8",
          title: 'project 8',
          description: "an other project with a background image and giscus comments",
          section: "Projects",handler: () => {
              window.location.href = "/projects/8_project.html";
            },},{id: "projects-project-9",
          title: 'project 9',
          description: "another project with an image 🎉",
          section: "Projects",handler: () => {
              window.location.href = "/projects/9_project.html";
            },},{id: "projects-contingent-latent-planning",
          title: 'Contingent Latent Planning',
          description: "CoLaP plans with a frozen latent world model when some outcomes cannot be undone. It samples several futures of each plan, scores them by a learned asymmetric time-to-goal, and lets the plan branch on what the agent will see.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/colap.html";
            },},{id: "projects-open-world-amodal-counting",
          title: 'Open World Amodal Counting',
          description: "CountOCC counts the objects you cannot see, by reconstructing their features under the occluder and checking its attention against an unoccluded view.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/countocc.html";
            },},{id: "projects-goal-representations-amp-the-state-pathway",
          title: 'Goal Representations &amp;amp; the State Pathway',
          description: "Handed a perfect goal representation, a goal-conditioned agent barely acts better. The headroom is in how it sees its own position.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/goal-representations.html";
            },},{id: "projects-grounded-transitive-rl",
          title: 'Grounded Transitive RL',
          description: "Grounding divide-and-conquer value learning with temporal differences, so offline goal-conditioned RL stays correct when the dynamics are stochastic.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/gtrl.html";
            },},{id: "projects-language-guided-embodied-agents",
          title: 'Language Guided Embodied Agents',
          description: "A vision–language model reflects on each failed episode in structured language, and the reflection becomes time-localised reward shaping for robot manipulation.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/lagea.html";
            },},{id: "projects-time-series-forecasting",
          title: 'Time Series Forecasting',
          description: "T3Time reads a series three ways (in time, in frequency, and as a language prompt) and lets the forecast horizon decide how to weigh them.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/t3time.html";
            },},{id: "projects-human-activity-detection",
          title: 'Human Activity Detection',
          description: "U-ActionNet recognises human actions in drone footage. It crops each clip to the people in it, separates moving actors from the background in the frequency domain, and has a light version small enough for the edge.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/uactionnet.html";
            },},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%6D%6F%6E%61%66%61%62%64%75%6C%31%35@%67%6D%61%69%6C.%63%6F%6D", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/monaf-chowdhury", "_blank");
        },
      },{
        id: 'social-kaggle',
        title: 'Kaggle',
        section: 'Socials',
        handler: () => {
          window.open("https://www.kaggle.com/monafchowdhury", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/monaf-chowdhury", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=LBoyI9cAAAAJ", "_blank");
        },
      },{
        id: 'social-x',
        title: 'X',
        section: 'Socials',
        handler: () => {
          window.open("https://twitter.com/monaf_chowdhury", "_blank");
        },
      },];
