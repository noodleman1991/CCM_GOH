import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_text_section_width" AS ENUM('reading', 'wide');
  CREATE TYPE "public"."enum_pages_blocks_pictures_layout" AS ENUM('grid', 'feature', 'pair', 'full');
  CREATE TYPE "public"."enum_pages_blocks_chart_chart_type" AS ENUM('bar', 'groupedBar', 'stackedBar', 'line', 'area', 'pie', 'donut');
  CREATE TYPE "public"."enum_pages_blocks_text_section_2_width" AS ENUM('reading', 'wide');
  CREATE TYPE "public"."enum_pages_blocks_pictures_2_layout" AS ENUM('grid', 'feature', 'pair', 'full');
  CREATE TYPE "public"."enum_pages_blocks_chart_2_chart_type" AS ENUM('bar', 'groupedBar', 'stackedBar', 'line', 'area', 'pie', 'donut');
  CREATE TYPE "public"."enum__pages_v_blocks_text_section_width" AS ENUM('reading', 'wide');
  CREATE TYPE "public"."enum__pages_v_blocks_pictures_layout" AS ENUM('grid', 'feature', 'pair', 'full');
  CREATE TYPE "public"."enum__pages_v_blocks_chart_chart_type" AS ENUM('bar', 'groupedBar', 'stackedBar', 'line', 'area', 'pie', 'donut');
  CREATE TYPE "public"."enum__pages_v_blocks_text_section_2_width" AS ENUM('reading', 'wide');
  CREATE TYPE "public"."enum__pages_v_blocks_pictures_2_layout" AS ENUM('grid', 'feature', 'pair', 'full');
  CREATE TYPE "public"."enum__pages_v_blocks_chart_2_chart_type" AS ENUM('bar', 'groupedBar', 'stackedBar', 'line', 'area', 'pie', 'donut');
  CREATE TYPE "public"."enum_regional_communities_blocks_community_header_accent" AS ENUM('gold', 'sky', 'aqua', 'green', 'amber');
  CREATE TYPE "public"."enum_regional_communities_blocks_text_section_width" AS ENUM('reading', 'wide');
  CREATE TYPE "public"."enum_regional_communities_blocks_text_section_chap_1088cvw" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum_regional_communities_blocks_pictures_layout" AS ENUM('grid', 'feature', 'pair', 'full');
  CREATE TYPE "public"."enum_regional_communities_blocks_pictures_chapter_chapter_kind" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum_regional_communities_blocks_key_figures_chapt_1arsqae" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum_regional_communities_blocks_chart_chart_type" AS ENUM('bar', 'groupedBar', 'stackedBar', 'line', 'area', 'pie', 'donut');
  CREATE TYPE "public"."enum_regional_communities_blocks_chart_chapter_chapter_kind" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum_regional_communities_blocks_data_table_chapte_10d2ghk" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum_regional_communities_blocks_community_header_2_accent" AS ENUM('gold', 'sky', 'aqua', 'green', 'amber');
  CREATE TYPE "public"."enum_regional_communities_blocks_text_section_2_width" AS ENUM('reading', 'wide');
  CREATE TYPE "public"."enum_regional_communities_blocks_text_section_2_ch_xx736j" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum_regional_communities_blocks_pictures_2_layout" AS ENUM('grid', 'feature', 'pair', 'full');
  CREATE TYPE "public"."enum_regional_communities_blocks_pictures_2_chapte_t6s4lr" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum_regional_communities_blocks_key_figures_2_cha_1e0wp6t" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum_regional_communities_blocks_chart_2_chart_type" AS ENUM('bar', 'groupedBar', 'stackedBar', 'line', 'area', 'pie', 'donut');
  CREATE TYPE "public"."enum_regional_communities_blocks_chart_2_chapter_chapter_kind" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum_regional_communities_blocks_data_table_2_chap_1cs4fr3" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum__regional_communities_v_blocks_community_header_accent" AS ENUM('gold', 'sky', 'aqua', 'green', 'amber');
  CREATE TYPE "public"."enum__regional_communities_v_blocks_text_section_width" AS ENUM('reading', 'wide');
  CREATE TYPE "public"."enum__regional_communities_v_blocks_text_section_c_1r0aalm" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum__regional_communities_v_blocks_pictures_layout" AS ENUM('grid', 'feature', 'pair', 'full');
  CREATE TYPE "public"."enum__regional_communities_v_blocks_pictures_chapt_14gaffy" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum__regional_communities_v_blocks_key_figures_ch_hy52x8" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum__regional_communities_v_blocks_chart_chart_type" AS ENUM('bar', 'groupedBar', 'stackedBar', 'line', 'area', 'pie', 'donut');
  CREATE TYPE "public"."enum__regional_communities_v_blocks_chart_chapter_chapter_kind" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum__regional_communities_v_blocks_data_table_cha_1rje7oa" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum__regional_communities_v_blocks_community_header_2_accent" AS ENUM('gold', 'sky', 'aqua', 'green', 'amber');
  CREATE TYPE "public"."enum__regional_communities_v_blocks_text_section_2_width" AS ENUM('reading', 'wide');
  CREATE TYPE "public"."enum__regional_communities_v_blocks_text_section_2_xjmgwx" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum__regional_communities_v_blocks_pictures_2_layout" AS ENUM('grid', 'feature', 'pair', 'full');
  CREATE TYPE "public"."enum__regional_communities_v_blocks_pictures_2_cha_1cz77jh" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum__regional_communities_v_blocks_key_figures_2__1xrby5n" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum__regional_communities_v_blocks_chart_2_chart_type" AS ENUM('bar', 'groupedBar', 'stackedBar', 'line', 'area', 'pie', 'donut');
  CREATE TYPE "public"."enum__regional_communities_v_blocks_chart_2_chapte_2qdbns" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum__regional_communities_v_blocks_data_table_2_c_19cpki9" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum_special_communities_blocks_community_header_accent" AS ENUM('gold', 'sky', 'aqua', 'green', 'amber');
  CREATE TYPE "public"."enum_special_communities_blocks_community_header_c_ssfjsk" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum_special_communities_blocks_hero1_image_position" AS ENUM('right', 'left');
  CREATE TYPE "public"."enum_special_communities_blocks_hero1_chapter_chapter_kind" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum_special_communities_blocks_hero2_chapter_chapter_kind" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum_special_communities_blocks_section_header_section_width" AS ENUM('default', 'narrow');
  CREATE TYPE "public"."enum_special_communities_blocks_section_header_stack_align" AS ENUM('left', 'center');
  CREATE TYPE "public"."enum_special_communities_blocks_section_header_cha_wlu1hi" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum_special_communities_blocks_split_row_chapter_chapter_kind" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum_special_communities_blocks_text_section_width" AS ENUM('reading', 'wide');
  CREATE TYPE "public"."enum_special_communities_blocks_text_section_chapt_adq6k4" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum_special_communities_blocks_pictures_layout" AS ENUM('grid', 'feature', 'pair', 'full');
  CREATE TYPE "public"."enum_special_communities_blocks_pictures_chapter_chapter_kind" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum_special_communities_blocks_carousel1_size" AS ENUM('one', 'two', 'three');
  CREATE TYPE "public"."enum_special_communities_blocks_carousel1_indicators" AS ENUM('none', 'dots', 'count');
  CREATE TYPE "public"."enum_special_communities_blocks_carousel1_chapter_chapter_kind" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum_special_communities_blocks_timeline_row_chapt_vwidid" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum_special_communities_blocks_faqs_chapter_chapter_kind" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum_special_communities_blocks_content_feed_kinds" AS ENUM('caseStudies', 'newsPosts', 'events', 'livedExperiences', 'researchOutputs', 'agendas');
  CREATE TYPE "public"."enum_special_communities_blocks_content_feed_filte_1khedty" AS ENUM('ssa', 'nawa', 'csa', 'esea', 'lac', 'oce', 'enam');
  CREATE TYPE "public"."enum_special_communities_blocks_content_feed_fill" AS ENUM('automatic', 'automaticWithPicks', 'picksOnly');
  CREATE TYPE "public"."enum_special_communities_blocks_content_feed_sort" AS ENUM('newest', 'featuredFirst', 'upcomingSoonest', 'myOrder');
  CREATE TYPE "public"."enum_special_communities_blocks_content_feed_layout" AS ENUM('spotlight', 'grid', 'carousel', 'list');
  CREATE TYPE "public"."enum_special_communities_blocks_content_feed_chapt_1r32k67" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum_special_communities_blocks_key_figures_chapte_gk2d9q" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum_special_communities_blocks_chart_chart_type" AS ENUM('bar', 'groupedBar', 'stackedBar', 'line', 'area', 'pie', 'donut');
  CREATE TYPE "public"."enum_special_communities_blocks_chart_chapter_chapter_kind" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum_special_communities_blocks_data_table_chapter_chapter_kind" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum_special_communities_blocks_events_calendar_ch_imanid" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum_special_communities_blocks_people_widget_region" AS ENUM('ssa', 'nawa', 'csa', 'esea', 'lac', 'oce', 'enam');
  CREATE TYPE "public"."enum_special_communities_blocks_people_widget_chap_rar4gt" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum_special_communities_blocks_grid_row_mode" AS ENUM('manual', 'dynamic-recent', 'dynamic-featured');
  CREATE TYPE "public"."enum_special_communities_blocks_grid_row_grid_columns" AS ENUM('grid-cols-2', 'grid-cols-3', 'grid-cols-4', 'grid-cols-5');
  CREATE TYPE "public"."enum_special_communities_blocks_grid_row_card_variant" AS ENUM('classic', 'wide');
  CREATE TYPE "public"."enum_special_communities_blocks_grid_row_chapter_chapter_kind" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum_special_communities_blocks_region_map_chapter_chapter_kind" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum_special_communities_blocks_community_carousel_speed" AS ENUM('calm', 'normal');
  CREATE TYPE "public"."enum_special_communities_blocks_community_carousel_1sc5q9l" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum_special_communities_blocks_atlas_embed_region" AS ENUM('ssa', 'nawa', 'csa', 'esea', 'lac', 'oce', 'enam');
  CREATE TYPE "public"."enum_special_communities_blocks_atlas_embed_chapte_bgnk4e" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum_special_communities_blocks_cta1_section_width" AS ENUM('default', 'narrow');
  CREATE TYPE "public"."enum_special_communities_blocks_cta1_stack_align" AS ENUM('left', 'center');
  CREATE TYPE "public"."enum_special_communities_blocks_cta1_chapter_chapter_kind" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum_special_communities_blocks_submit_story_banne_jjbncy" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum_special_communities_blocks_form_newsletter_ch_m2ged9" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum_special_communities_blocks_logo_cloud1_images_org_type" AS ENUM('ngo', 'research', 'university', 'government', 'international', 'company', 'community', 'foundation', 'other');
  CREATE TYPE "public"."enum_special_communities_blocks_logo_cloud1_layout" AS ENUM('grid', 'carousel', 'marquee');
  CREATE TYPE "public"."enum_special_communities_blocks_logo_cloud1_motion_speed" AS ENUM('default', 'slow');
  CREATE TYPE "public"."enum_special_communities_blocks_logo_cloud1_chapte_p2z0gt" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum_special_communities_blocks_carousel2_chapter_chapter_kind" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum_special_communities_blocks_community_header_2_accent" AS ENUM('gold', 'sky', 'aqua', 'green', 'amber');
  CREATE TYPE "public"."enum_special_communities_blocks_community_header_2_fwover" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum_special_communities_blocks_hero1_2_image_position" AS ENUM('right', 'left');
  CREATE TYPE "public"."enum_special_communities_blocks_hero1_2_chapter_chapter_kind" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum_special_communities_blocks_hero2_2_chapter_chapter_kind" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum_special_communities_blocks_section_header_2_section_width" AS ENUM('default', 'narrow');
  CREATE TYPE "public"."enum_special_communities_blocks_section_header_2_stack_align" AS ENUM('left', 'center');
  CREATE TYPE "public"."enum_special_communities_blocks_section_header_2_c_1r6ny5x" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum_special_communities_blocks_split_row_2_chapte_1k0z5t7" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum_special_communities_blocks_text_section_2_width" AS ENUM('reading', 'wide');
  CREATE TYPE "public"."enum_special_communities_blocks_text_section_2_cha_6f0fnn" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum_special_communities_blocks_pictures_2_layout" AS ENUM('grid', 'feature', 'pair', 'full');
  CREATE TYPE "public"."enum_special_communities_blocks_pictures_2_chapter_chapter_kind" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum_special_communities_blocks_carousel1_2_size" AS ENUM('one', 'two', 'three');
  CREATE TYPE "public"."enum_special_communities_blocks_carousel1_2_indicators" AS ENUM('none', 'dots', 'count');
  CREATE TYPE "public"."enum_special_communities_blocks_carousel1_2_chapte_15t9zqd" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum_special_communities_blocks_timeline_row_2_cha_1f3imsi" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum_special_communities_blocks_faqs_2_chapter_chapter_kind" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum_special_communities_blocks_content_feed_2_kinds" AS ENUM('caseStudies', 'newsPosts', 'events', 'livedExperiences', 'researchOutputs', 'agendas');
  CREATE TYPE "public"."enum_special_communities_blocks_content_feed_2_fil_19ta6q7" AS ENUM('ssa', 'nawa', 'csa', 'esea', 'lac', 'oce', 'enam');
  CREATE TYPE "public"."enum_special_communities_blocks_content_feed_2_fill" AS ENUM('automatic', 'automaticWithPicks', 'picksOnly');
  CREATE TYPE "public"."enum_special_communities_blocks_content_feed_2_sort" AS ENUM('newest', 'featuredFirst', 'upcomingSoonest', 'myOrder');
  CREATE TYPE "public"."enum_special_communities_blocks_content_feed_2_layout" AS ENUM('spotlight', 'grid', 'carousel', 'list');
  CREATE TYPE "public"."enum_special_communities_blocks_content_feed_2_cha_1fjpnfw" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum_special_communities_blocks_key_figures_2_chap_15wuju5" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum_special_communities_blocks_chart_2_chart_type" AS ENUM('bar', 'groupedBar', 'stackedBar', 'line', 'area', 'pie', 'donut');
  CREATE TYPE "public"."enum_special_communities_blocks_chart_2_chapter_chapter_kind" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum_special_communities_blocks_data_table_2_chapt_18mmhqv" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum_special_communities_blocks_events_calendar_2__1o7y11e" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum_special_communities_blocks_people_widget_2_region" AS ENUM('ssa', 'nawa', 'csa', 'esea', 'lac', 'oce', 'enam');
  CREATE TYPE "public"."enum_special_communities_blocks_people_widget_2_ch_glyu16" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum_special_communities_blocks_grid_row_2_mode" AS ENUM('manual', 'dynamic-recent', 'dynamic-featured');
  CREATE TYPE "public"."enum_special_communities_blocks_grid_row_2_grid_columns" AS ENUM('grid-cols-2', 'grid-cols-3', 'grid-cols-4', 'grid-cols-5');
  CREATE TYPE "public"."enum_special_communities_blocks_grid_row_2_card_variant" AS ENUM('classic', 'wide');
  CREATE TYPE "public"."enum_special_communities_blocks_grid_row_2_chapter_chapter_kind" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum_special_communities_blocks_region_map_2_chapt_1sf3ah" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum_special_communities_blocks_community_carousel_2_speed" AS ENUM('calm', 'normal');
  CREATE TYPE "public"."enum_special_communities_blocks_community_carousel_2081am" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum_special_communities_blocks_atlas_embed_2_region" AS ENUM('ssa', 'nawa', 'csa', 'esea', 'lac', 'oce', 'enam');
  CREATE TYPE "public"."enum_special_communities_blocks_atlas_embed_2_chap_56oyvx" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum_special_communities_blocks_cta1_2_section_width" AS ENUM('default', 'narrow');
  CREATE TYPE "public"."enum_special_communities_blocks_cta1_2_stack_align" AS ENUM('left', 'center');
  CREATE TYPE "public"."enum_special_communities_blocks_cta1_2_chapter_chapter_kind" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum_special_communities_blocks_submit_story_banne_1x9hvt" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum_special_communities_blocks_form_newsletter_2__1mvpmp6" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum_special_communities_blocks_logo_cloud1_2_images_org_type" AS ENUM('ngo', 'research', 'university', 'government', 'international', 'company', 'community', 'foundation', 'other');
  CREATE TYPE "public"."enum_special_communities_blocks_logo_cloud1_2_layout" AS ENUM('grid', 'carousel', 'marquee');
  CREATE TYPE "public"."enum_special_communities_blocks_logo_cloud1_2_motion_speed" AS ENUM('default', 'slow');
  CREATE TYPE "public"."enum_special_communities_blocks_logo_cloud1_2_chap_jfjwsq" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum_special_communities_blocks_carousel2_2_chapte_cz797i" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum_special_communities_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__special_communities_v_blocks_community_header_accent" AS ENUM('gold', 'sky', 'aqua', 'green', 'amber');
  CREATE TYPE "public"."enum__special_communities_v_blocks_community_heade_luts1o" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum__special_communities_v_blocks_hero1_image_position" AS ENUM('right', 'left');
  CREATE TYPE "public"."enum__special_communities_v_blocks_hero1_chapter_chapter_kind" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum__special_communities_v_blocks_hero2_chapter_chapter_kind" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum__special_communities_v_blocks_section_header_section_width" AS ENUM('default', 'narrow');
  CREATE TYPE "public"."enum__special_communities_v_blocks_section_header_stack_align" AS ENUM('left', 'center');
  CREATE TYPE "public"."enum__special_communities_v_blocks_section_header__1hvsace" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum__special_communities_v_blocks_split_row_chapt_fot3s4" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum__special_communities_v_blocks_text_section_width" AS ENUM('reading', 'wide');
  CREATE TYPE "public"."enum__special_communities_v_blocks_text_section_ch_1x2rtu4" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum__special_communities_v_blocks_pictures_layout" AS ENUM('grid', 'feature', 'pair', 'full');
  CREATE TYPE "public"."enum__special_communities_v_blocks_pictures_chapte_17sh7so" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum__special_communities_v_blocks_carousel1_size" AS ENUM('one', 'two', 'three');
  CREATE TYPE "public"."enum__special_communities_v_blocks_carousel1_indicators" AS ENUM('none', 'dots', 'count');
  CREATE TYPE "public"."enum__special_communities_v_blocks_carousel1_chapt_1jb29zi" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum__special_communities_v_blocks_timeline_row_ch_366knx" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum__special_communities_v_blocks_faqs_chapter_chapter_kind" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum__special_communities_v_blocks_content_feed_kinds" AS ENUM('caseStudies', 'newsPosts', 'events', 'livedExperiences', 'researchOutputs', 'agendas');
  CREATE TYPE "public"."enum__special_communities_v_blocks_content_feed_fi_hqvnby" AS ENUM('ssa', 'nawa', 'csa', 'esea', 'lac', 'oce', 'enam');
  CREATE TYPE "public"."enum__special_communities_v_blocks_content_feed_fill" AS ENUM('automatic', 'automaticWithPicks', 'picksOnly');
  CREATE TYPE "public"."enum__special_communities_v_blocks_content_feed_sort" AS ENUM('newest', 'featuredFirst', 'upcomingSoonest', 'myOrder');
  CREATE TYPE "public"."enum__special_communities_v_blocks_content_feed_layout" AS ENUM('spotlight', 'grid', 'carousel', 'list');
  CREATE TYPE "public"."enum__special_communities_v_blocks_content_feed_ch_1or7asn" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum__special_communities_v_blocks_key_figures_cha_1kk5odi" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum__special_communities_v_blocks_chart_chart_type" AS ENUM('bar', 'groupedBar', 'stackedBar', 'line', 'area', 'pie', 'donut');
  CREATE TYPE "public"."enum__special_communities_v_blocks_chart_chapter_chapter_kind" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum__special_communities_v_blocks_data_table_chap_1fa5obs" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum__special_communities_v_blocks_events_calendar_mjmi7x" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum__special_communities_v_blocks_people_widget_region" AS ENUM('ssa', 'nawa', 'csa', 'esea', 'lac', 'oce', 'enam');
  CREATE TYPE "public"."enum__special_communities_v_blocks_people_widget_c_q5cumt" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum__special_communities_v_blocks_grid_row_mode" AS ENUM('manual', 'dynamic-recent', 'dynamic-featured');
  CREATE TYPE "public"."enum__special_communities_v_blocks_grid_row_grid_columns" AS ENUM('grid-cols-2', 'grid-cols-3', 'grid-cols-4', 'grid-cols-5');
  CREATE TYPE "public"."enum__special_communities_v_blocks_grid_row_card_variant" AS ENUM('classic', 'wide');
  CREATE TYPE "public"."enum__special_communities_v_blocks_grid_row_chapte_16dgvec" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum__special_communities_v_blocks_region_map_chap_1ej4462" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum__special_communities_v_blocks_community_carousel_speed" AS ENUM('calm', 'normal');
  CREATE TYPE "public"."enum__special_communities_v_blocks_community_carou_dcpb0x" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum__special_communities_v_blocks_atlas_embed_region" AS ENUM('ssa', 'nawa', 'csa', 'esea', 'lac', 'oce', 'enam');
  CREATE TYPE "public"."enum__special_communities_v_blocks_atlas_embed_cha_k7oirq" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum__special_communities_v_blocks_cta1_section_width" AS ENUM('default', 'narrow');
  CREATE TYPE "public"."enum__special_communities_v_blocks_cta1_stack_align" AS ENUM('left', 'center');
  CREATE TYPE "public"."enum__special_communities_v_blocks_cta1_chapter_chapter_kind" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum__special_communities_v_blocks_submit_story_ba_1j6qjsq" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum__special_communities_v_blocks_form_newsletter_b9cx0l" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum__special_communities_v_blocks_logo_cloud1_images_org_type" AS ENUM('ngo', 'research', 'university', 'government', 'international', 'company', 'community', 'foundation', 'other');
  CREATE TYPE "public"."enum__special_communities_v_blocks_logo_cloud1_layout" AS ENUM('grid', 'carousel', 'marquee');
  CREATE TYPE "public"."enum__special_communities_v_blocks_logo_cloud1_motion_speed" AS ENUM('default', 'slow');
  CREATE TYPE "public"."enum__special_communities_v_blocks_logo_cloud1_cha_xw73it" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum__special_communities_v_blocks_carousel2_chapt_e7ottt" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum__special_communities_v_blocks_community_header_2_accent" AS ENUM('gold', 'sky', 'aqua', 'green', 'amber');
  CREATE TYPE "public"."enum__special_communities_v_blocks_community_heade_1ex1oez" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum__special_communities_v_blocks_hero1_2_image_position" AS ENUM('right', 'left');
  CREATE TYPE "public"."enum__special_communities_v_blocks_hero1_2_chapter_chapter_kind" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum__special_communities_v_blocks_hero2_2_chapter_chapter_kind" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum__special_communities_v_blocks_section_header__xzuvn5" AS ENUM('default', 'narrow');
  CREATE TYPE "public"."enum__special_communities_v_blocks_section_header_2_stack_align" AS ENUM('left', 'center');
  CREATE TYPE "public"."enum__special_communities_v_blocks_section_header__1a692ot" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum__special_communities_v_blocks_split_row_2_cha_1firkkz" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum__special_communities_v_blocks_text_section_2_width" AS ENUM('reading', 'wide');
  CREATE TYPE "public"."enum__special_communities_v_blocks_text_section_2__1pjexuz" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum__special_communities_v_blocks_pictures_2_layout" AS ENUM('grid', 'feature', 'pair', 'full');
  CREATE TYPE "public"."enum__special_communities_v_blocks_pictures_2_chap_q4wtfj" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum__special_communities_v_blocks_carousel1_2_size" AS ENUM('one', 'two', 'three');
  CREATE TYPE "public"."enum__special_communities_v_blocks_carousel1_2_indicators" AS ENUM('none', 'dots', 'count');
  CREATE TYPE "public"."enum__special_communities_v_blocks_carousel1_2_cha_15dpfyl" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum__special_communities_v_blocks_timeline_row_2__9dy4lm" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum__special_communities_v_blocks_faqs_2_chapter_chapter_kind" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum__special_communities_v_blocks_content_feed_2_kinds" AS ENUM('caseStudies', 'newsPosts', 'events', 'livedExperiences', 'researchOutputs', 'agendas');
  CREATE TYPE "public"."enum__special_communities_v_blocks_content_feed_2__i4yfyv" AS ENUM('ssa', 'nawa', 'csa', 'esea', 'lac', 'oce', 'enam');
  CREATE TYPE "public"."enum__special_communities_v_blocks_content_feed_2_fill" AS ENUM('automatic', 'automaticWithPicks', 'picksOnly');
  CREATE TYPE "public"."enum__special_communities_v_blocks_content_feed_2_sort" AS ENUM('newest', 'featuredFirst', 'upcomingSoonest', 'myOrder');
  CREATE TYPE "public"."enum__special_communities_v_blocks_content_feed_2_layout" AS ENUM('spotlight', 'grid', 'carousel', 'list');
  CREATE TYPE "public"."enum__special_communities_v_blocks_content_feed_2__18xbtb8" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum__special_communities_v_blocks_key_figures_2_c_1x4z21h" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum__special_communities_v_blocks_chart_2_chart_type" AS ENUM('bar', 'groupedBar', 'stackedBar', 'line', 'area', 'pie', 'donut');
  CREATE TYPE "public"."enum__special_communities_v_blocks_chart_2_chapter_chapter_kind" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum__special_communities_v_blocks_data_table_2_ch_pfrn73" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum__special_communities_v_blocks_events_calendar_mlov1m" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum__special_communities_v_blocks_people_widget_2_region" AS ENUM('ssa', 'nawa', 'csa', 'esea', 'lac', 'oce', 'enam');
  CREATE TYPE "public"."enum__special_communities_v_blocks_people_widget_2_1twh7ma" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum__special_communities_v_blocks_grid_row_2_mode" AS ENUM('manual', 'dynamic-recent', 'dynamic-featured');
  CREATE TYPE "public"."enum__special_communities_v_blocks_grid_row_2_grid_columns" AS ENUM('grid-cols-2', 'grid-cols-3', 'grid-cols-4', 'grid-cols-5');
  CREATE TYPE "public"."enum__special_communities_v_blocks_grid_row_2_card_variant" AS ENUM('classic', 'wide');
  CREATE TYPE "public"."enum__special_communities_v_blocks_grid_row_2_chap_h8voqr" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum__special_communities_v_blocks_region_map_2_ch_1ls58b5" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum__special_communities_v_blocks_community_carousel_2_speed" AS ENUM('calm', 'normal');
  CREATE TYPE "public"."enum__special_communities_v_blocks_community_carou_1amgwl2" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum__special_communities_v_blocks_atlas_embed_2_region" AS ENUM('ssa', 'nawa', 'csa', 'esea', 'lac', 'oce', 'enam');
  CREATE TYPE "public"."enum__special_communities_v_blocks_atlas_embed_2_c_1062vn9" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum__special_communities_v_blocks_cta1_2_section_width" AS ENUM('default', 'narrow');
  CREATE TYPE "public"."enum__special_communities_v_blocks_cta1_2_stack_align" AS ENUM('left', 'center');
  CREATE TYPE "public"."enum__special_communities_v_blocks_cta1_2_chapter_chapter_kind" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum__special_communities_v_blocks_submit_story_ba_fynlpt" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum__special_communities_v_blocks_form_newsletter_gnqmjm" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum__special_communities_v_blocks_logo_cloud1_2_i_m15jrg" AS ENUM('ngo', 'research', 'university', 'government', 'international', 'company', 'community', 'foundation', 'other');
  CREATE TYPE "public"."enum__special_communities_v_blocks_logo_cloud1_2_layout" AS ENUM('grid', 'carousel', 'marquee');
  CREATE TYPE "public"."enum__special_communities_v_blocks_logo_cloud1_2_motion_speed" AS ENUM('default', 'slow');
  CREATE TYPE "public"."enum__special_communities_v_blocks_logo_cloud1_2_c_1lcgggi" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum__special_communities_v_blocks_carousel2_2_cha_1jeixnq" AS ENUM('none', 'overview', 'agendas', 'caseStudies', 'news', 'events', 'voices', 'members', 'partners', 'custom');
  CREATE TYPE "public"."enum__special_communities_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__special_communities_v_published_locale" AS ENUM('en', 'es', 'fr', 'ar');
  CREATE TYPE "public"."enum_homepage_blocks_text_section_width" AS ENUM('reading', 'wide');
  CREATE TYPE "public"."enum_homepage_blocks_pictures_layout" AS ENUM('grid', 'feature', 'pair', 'full');
  CREATE TYPE "public"."enum_homepage_blocks_chart_chart_type" AS ENUM('bar', 'groupedBar', 'stackedBar', 'line', 'area', 'pie', 'donut');
  CREATE TYPE "public"."enum_homepage_blocks_text_section_2_width" AS ENUM('reading', 'wide');
  CREATE TYPE "public"."enum_homepage_blocks_pictures_2_layout" AS ENUM('grid', 'feature', 'pair', 'full');
  CREATE TYPE "public"."enum_homepage_blocks_chart_2_chart_type" AS ENUM('bar', 'groupedBar', 'stackedBar', 'line', 'area', 'pie', 'donut');
  CREATE TYPE "public"."enum__homepage_v_blocks_text_section_width" AS ENUM('reading', 'wide');
  CREATE TYPE "public"."enum__homepage_v_blocks_pictures_layout" AS ENUM('grid', 'feature', 'pair', 'full');
  CREATE TYPE "public"."enum__homepage_v_blocks_chart_chart_type" AS ENUM('bar', 'groupedBar', 'stackedBar', 'line', 'area', 'pie', 'donut');
  CREATE TYPE "public"."enum__homepage_v_blocks_text_section_2_width" AS ENUM('reading', 'wide');
  CREATE TYPE "public"."enum__homepage_v_blocks_pictures_2_layout" AS ENUM('grid', 'feature', 'pair', 'full');
  CREATE TYPE "public"."enum__homepage_v_blocks_chart_2_chart_type" AS ENUM('bar', 'groupedBar', 'stackedBar', 'line', 'area', 'pie', 'donut');
  CREATE TABLE "pages_blocks_text_section" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"width" "enum_pages_blocks_text_section_width" DEFAULT 'reading',
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_text_section_locales" (
  	"body" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_pictures_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" varchar,
  	"credit" varchar
  );
  
  CREATE TABLE "pages_blocks_pictures_items_locales" (
  	"alt" varchar,
  	"caption" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_pictures" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"layout" "enum_pages_blocks_pictures_layout" DEFAULT 'grid',
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_pictures_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_key_figures_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_key_figures_items_locales" (
  	"value" varchar,
  	"label" varchar,
  	"note" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_key_figures" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_key_figures_locales" (
  	"heading" varchar,
  	"source" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_chart_annotations" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"at_label" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "pages_blocks_chart" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"chart_type" "enum_pages_blocks_chart_chart_type" DEFAULT 'bar',
  	"threshold_value" numeric,
  	"threshold_label" varchar,
  	"source_url" varchar,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_chart_locales" (
  	"heading" varchar,
  	"data" varchar,
  	"highlight" varchar,
  	"unit" varchar,
  	"alt" varchar,
  	"caption" varchar,
  	"source" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_data_table" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"highlight" varchar,
  	"first_column_labels" boolean DEFAULT true,
  	"source_url" varchar,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_data_table_locales" (
  	"heading" varchar,
  	"data" varchar,
  	"caption" varchar,
  	"source" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_text_section_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"body" jsonb,
  	"width" "enum_pages_blocks_text_section_2_width" DEFAULT 'reading',
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_pictures_2_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" varchar,
  	"alt" varchar,
  	"caption" varchar,
  	"credit" varchar
  );
  
  CREATE TABLE "pages_blocks_pictures_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"layout" "enum_pages_blocks_pictures_2_layout" DEFAULT 'grid',
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_key_figures_2_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"note" varchar
  );
  
  CREATE TABLE "pages_blocks_key_figures_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"source" varchar,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_chart_2_annotations" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"at_label" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "pages_blocks_chart_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"chart_type" "enum_pages_blocks_chart_2_chart_type" DEFAULT 'bar',
  	"data" varchar,
  	"highlight" varchar,
  	"unit" varchar,
  	"alt" varchar,
  	"threshold_value" numeric,
  	"threshold_label" varchar,
  	"caption" varchar,
  	"source" varchar,
  	"source_url" varchar,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_data_table_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"data" varchar,
  	"highlight" varchar,
  	"first_column_labels" boolean DEFAULT true,
  	"caption" varchar,
  	"source" varchar,
  	"source_url" varchar,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_text_section" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"width" "enum__pages_v_blocks_text_section_width" DEFAULT 'reading',
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_text_section_locales" (
  	"body" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_pictures_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" varchar,
  	"credit" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_pictures_items_locales" (
  	"alt" varchar,
  	"caption" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_pictures" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"layout" "enum__pages_v_blocks_pictures_layout" DEFAULT 'grid',
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_pictures_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_key_figures_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_key_figures_items_locales" (
  	"value" varchar,
  	"label" varchar,
  	"note" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_key_figures" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_key_figures_locales" (
  	"heading" varchar,
  	"source" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_chart_annotations" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"at_label" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_chart" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"chart_type" "enum__pages_v_blocks_chart_chart_type" DEFAULT 'bar',
  	"threshold_value" numeric,
  	"threshold_label" varchar,
  	"source_url" varchar,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_chart_locales" (
  	"heading" varchar,
  	"data" varchar,
  	"highlight" varchar,
  	"unit" varchar,
  	"alt" varchar,
  	"caption" varchar,
  	"source" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_data_table" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"highlight" varchar,
  	"first_column_labels" boolean DEFAULT true,
  	"source_url" varchar,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_data_table_locales" (
  	"heading" varchar,
  	"data" varchar,
  	"caption" varchar,
  	"source" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_text_section_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"body" jsonb,
  	"width" "enum__pages_v_blocks_text_section_2_width" DEFAULT 'reading',
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_pictures_2_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" varchar,
  	"alt" varchar,
  	"caption" varchar,
  	"credit" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_pictures_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"layout" "enum__pages_v_blocks_pictures_2_layout" DEFAULT 'grid',
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_key_figures_2_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"note" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_key_figures_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"source" varchar,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_chart_2_annotations" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"at_label" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_chart_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"chart_type" "enum__pages_v_blocks_chart_2_chart_type" DEFAULT 'bar',
  	"data" varchar,
  	"highlight" varchar,
  	"unit" varchar,
  	"alt" varchar,
  	"threshold_value" numeric,
  	"threshold_label" varchar,
  	"caption" varchar,
  	"source" varchar,
  	"source_url" varchar,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_data_table_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"data" varchar,
  	"highlight" varchar,
  	"first_column_labels" boolean DEFAULT true,
  	"caption" varchar,
  	"source" varchar,
  	"source_url" varchar,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "regional_communities_blocks_community_header_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"href" varchar,
  	"target" boolean,
  	"button_variant_variant" "enum_btn_variant" DEFAULT 'default',
  	"button_variant_size" "enum_btn_size" DEFAULT 'default',
  	"button_variant_stroke" "enum_btn_stroke" DEFAULT 'none'
  );
  
  CREATE TABLE "regional_communities_blocks_community_header_links_locales" (
  	"title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "regional_communities_blocks_text_section" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"width" "enum_regional_communities_blocks_text_section_width" DEFAULT 'reading',
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"chapter_kind" "enum_regional_communities_blocks_text_section_chap_1088cvw" DEFAULT 'none',
  	"block_name" varchar
  );
  
  CREATE TABLE "regional_communities_blocks_text_section_locales" (
  	"body" jsonb,
  	"chapter_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "regional_communities_blocks_pictures_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" varchar,
  	"credit" varchar
  );
  
  CREATE TABLE "regional_communities_blocks_pictures_items_locales" (
  	"alt" varchar,
  	"caption" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "regional_communities_blocks_pictures" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"layout" "enum_regional_communities_blocks_pictures_layout" DEFAULT 'grid',
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"chapter_kind" "enum_regional_communities_blocks_pictures_chapter_chapter_kind" DEFAULT 'none',
  	"block_name" varchar
  );
  
  CREATE TABLE "regional_communities_blocks_pictures_locales" (
  	"heading" varchar,
  	"chapter_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "regional_communities_blocks_key_figures_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "regional_communities_blocks_key_figures_items_locales" (
  	"value" varchar,
  	"label" varchar,
  	"note" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "regional_communities_blocks_key_figures" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"chapter_kind" "enum_regional_communities_blocks_key_figures_chapt_1arsqae" DEFAULT 'none',
  	"block_name" varchar
  );
  
  CREATE TABLE "regional_communities_blocks_key_figures_locales" (
  	"heading" varchar,
  	"source" varchar,
  	"chapter_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "regional_communities_blocks_chart_annotations" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"at_label" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "regional_communities_blocks_chart" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"chart_type" "enum_regional_communities_blocks_chart_chart_type" DEFAULT 'bar',
  	"threshold_value" numeric,
  	"threshold_label" varchar,
  	"source_url" varchar,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"chapter_kind" "enum_regional_communities_blocks_chart_chapter_chapter_kind" DEFAULT 'none',
  	"block_name" varchar
  );
  
  CREATE TABLE "regional_communities_blocks_chart_locales" (
  	"heading" varchar,
  	"data" varchar,
  	"highlight" varchar,
  	"unit" varchar,
  	"alt" varchar,
  	"caption" varchar,
  	"source" varchar,
  	"chapter_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "regional_communities_blocks_data_table" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"highlight" varchar,
  	"first_column_labels" boolean DEFAULT true,
  	"source_url" varchar,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"chapter_kind" "enum_regional_communities_blocks_data_table_chapte_10d2ghk" DEFAULT 'none',
  	"block_name" varchar
  );
  
  CREATE TABLE "regional_communities_blocks_data_table_locales" (
  	"heading" varchar,
  	"data" varchar,
  	"caption" varchar,
  	"source" varchar,
  	"chapter_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "regional_communities_blocks_community_header_2_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"href" varchar,
  	"target" boolean,
  	"button_variant_variant" "enum_btn_variant" DEFAULT 'default',
  	"button_variant_size" "enum_btn_size" DEFAULT 'default',
  	"button_variant_stroke" "enum_btn_stroke" DEFAULT 'none'
  );
  
  CREATE TABLE "regional_communities_blocks_text_section_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"body" jsonb,
  	"width" "enum_regional_communities_blocks_text_section_2_width" DEFAULT 'reading',
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"chapter_kind" "enum_regional_communities_blocks_text_section_2_ch_xx736j" DEFAULT 'none',
  	"chapter_label" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "regional_communities_blocks_pictures_2_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" varchar,
  	"alt" varchar,
  	"caption" varchar,
  	"credit" varchar
  );
  
  CREATE TABLE "regional_communities_blocks_pictures_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"layout" "enum_regional_communities_blocks_pictures_2_layout" DEFAULT 'grid',
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"chapter_kind" "enum_regional_communities_blocks_pictures_2_chapte_t6s4lr" DEFAULT 'none',
  	"chapter_label" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "regional_communities_blocks_key_figures_2_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"note" varchar
  );
  
  CREATE TABLE "regional_communities_blocks_key_figures_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"source" varchar,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"chapter_kind" "enum_regional_communities_blocks_key_figures_2_cha_1e0wp6t" DEFAULT 'none',
  	"chapter_label" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "regional_communities_blocks_chart_2_annotations" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"at_label" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "regional_communities_blocks_chart_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"chart_type" "enum_regional_communities_blocks_chart_2_chart_type" DEFAULT 'bar',
  	"data" varchar,
  	"highlight" varchar,
  	"unit" varchar,
  	"alt" varchar,
  	"threshold_value" numeric,
  	"threshold_label" varchar,
  	"caption" varchar,
  	"source" varchar,
  	"source_url" varchar,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"chapter_kind" "enum_regional_communities_blocks_chart_2_chapter_chapter_kind" DEFAULT 'none',
  	"chapter_label" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "regional_communities_blocks_data_table_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"data" varchar,
  	"highlight" varchar,
  	"first_column_labels" boolean DEFAULT true,
  	"caption" varchar,
  	"source" varchar,
  	"source_url" varchar,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"chapter_kind" "enum_regional_communities_blocks_data_table_2_chap_1cs4fr3" DEFAULT 'none',
  	"chapter_label" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_regional_communities_v_blocks_community_header_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"href" varchar,
  	"target" boolean,
  	"button_variant_variant" "enum_btn_variant" DEFAULT 'default',
  	"button_variant_size" "enum_btn_size" DEFAULT 'default',
  	"button_variant_stroke" "enum_btn_stroke" DEFAULT 'none',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_regional_communities_v_blocks_community_header_links_locales" (
  	"title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_regional_communities_v_blocks_text_section" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"width" "enum__regional_communities_v_blocks_text_section_width" DEFAULT 'reading',
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"chapter_kind" "enum__regional_communities_v_blocks_text_section_c_1r0aalm" DEFAULT 'none',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_regional_communities_v_blocks_text_section_locales" (
  	"body" jsonb,
  	"chapter_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_regional_communities_v_blocks_pictures_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" varchar,
  	"credit" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_regional_communities_v_blocks_pictures_items_locales" (
  	"alt" varchar,
  	"caption" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_regional_communities_v_blocks_pictures" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"layout" "enum__regional_communities_v_blocks_pictures_layout" DEFAULT 'grid',
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"chapter_kind" "enum__regional_communities_v_blocks_pictures_chapt_14gaffy" DEFAULT 'none',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_regional_communities_v_blocks_pictures_locales" (
  	"heading" varchar,
  	"chapter_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_regional_communities_v_blocks_key_figures_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_regional_communities_v_blocks_key_figures_items_locales" (
  	"value" varchar,
  	"label" varchar,
  	"note" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_regional_communities_v_blocks_key_figures" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"chapter_kind" "enum__regional_communities_v_blocks_key_figures_ch_hy52x8" DEFAULT 'none',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_regional_communities_v_blocks_key_figures_locales" (
  	"heading" varchar,
  	"source" varchar,
  	"chapter_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_regional_communities_v_blocks_chart_annotations" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"at_label" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_regional_communities_v_blocks_chart" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"chart_type" "enum__regional_communities_v_blocks_chart_chart_type" DEFAULT 'bar',
  	"threshold_value" numeric,
  	"threshold_label" varchar,
  	"source_url" varchar,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"chapter_kind" "enum__regional_communities_v_blocks_chart_chapter_chapter_kind" DEFAULT 'none',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_regional_communities_v_blocks_chart_locales" (
  	"heading" varchar,
  	"data" varchar,
  	"highlight" varchar,
  	"unit" varchar,
  	"alt" varchar,
  	"caption" varchar,
  	"source" varchar,
  	"chapter_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_regional_communities_v_blocks_data_table" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"highlight" varchar,
  	"first_column_labels" boolean DEFAULT true,
  	"source_url" varchar,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"chapter_kind" "enum__regional_communities_v_blocks_data_table_cha_1rje7oa" DEFAULT 'none',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_regional_communities_v_blocks_data_table_locales" (
  	"heading" varchar,
  	"data" varchar,
  	"caption" varchar,
  	"source" varchar,
  	"chapter_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_regional_communities_v_blocks_community_header_2_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"href" varchar,
  	"target" boolean,
  	"button_variant_variant" "enum_btn_variant" DEFAULT 'default',
  	"button_variant_size" "enum_btn_size" DEFAULT 'default',
  	"button_variant_stroke" "enum_btn_stroke" DEFAULT 'none',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_regional_communities_v_blocks_text_section_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"body" jsonb,
  	"width" "enum__regional_communities_v_blocks_text_section_2_width" DEFAULT 'reading',
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"chapter_kind" "enum__regional_communities_v_blocks_text_section_2_xjmgwx" DEFAULT 'none',
  	"chapter_label" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_regional_communities_v_blocks_pictures_2_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" varchar,
  	"alt" varchar,
  	"caption" varchar,
  	"credit" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_regional_communities_v_blocks_pictures_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"layout" "enum__regional_communities_v_blocks_pictures_2_layout" DEFAULT 'grid',
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"chapter_kind" "enum__regional_communities_v_blocks_pictures_2_cha_1cz77jh" DEFAULT 'none',
  	"chapter_label" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_regional_communities_v_blocks_key_figures_2_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"note" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_regional_communities_v_blocks_key_figures_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"source" varchar,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"chapter_kind" "enum__regional_communities_v_blocks_key_figures_2__1xrby5n" DEFAULT 'none',
  	"chapter_label" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_regional_communities_v_blocks_chart_2_annotations" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"at_label" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_regional_communities_v_blocks_chart_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"chart_type" "enum__regional_communities_v_blocks_chart_2_chart_type" DEFAULT 'bar',
  	"data" varchar,
  	"highlight" varchar,
  	"unit" varchar,
  	"alt" varchar,
  	"threshold_value" numeric,
  	"threshold_label" varchar,
  	"caption" varchar,
  	"source" varchar,
  	"source_url" varchar,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"chapter_kind" "enum__regional_communities_v_blocks_chart_2_chapte_2qdbns" DEFAULT 'none',
  	"chapter_label" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_regional_communities_v_blocks_data_table_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"data" varchar,
  	"highlight" varchar,
  	"first_column_labels" boolean DEFAULT true,
  	"caption" varchar,
  	"source" varchar,
  	"source_url" varchar,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"chapter_kind" "enum__regional_communities_v_blocks_data_table_2_c_19cpki9" DEFAULT 'none',
  	"chapter_label" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "special_communities_blocks_community_header_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"href" varchar,
  	"target" boolean,
  	"button_variant_variant" "enum_btn_variant" DEFAULT 'default',
  	"button_variant_size" "enum_btn_size" DEFAULT 'default',
  	"button_variant_stroke" "enum_btn_stroke" DEFAULT 'none'
  );
  
  CREATE TABLE "special_communities_blocks_community_header_links_locales" (
  	"title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "special_communities_blocks_community_header" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_asset_id" varchar,
  	"accent" "enum_special_communities_blocks_community_header_accent" DEFAULT 'gold',
  	"show_numbers" boolean DEFAULT true,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"chapter_kind" "enum_special_communities_blocks_community_header_c_ssfjsk" DEFAULT 'none',
  	"block_name" varchar
  );
  
  CREATE TABLE "special_communities_blocks_community_header_locales" (
  	"kicker" varchar,
  	"title" varchar,
  	"intro" varchar,
  	"image_alt" varchar,
  	"chapter_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "special_communities_blocks_hero1_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"href" varchar,
  	"target" boolean,
  	"button_variant_variant" "enum_btn_variant" DEFAULT 'default',
  	"button_variant_size" "enum_btn_size" DEFAULT 'default',
  	"button_variant_stroke" "enum_btn_stroke" DEFAULT 'none'
  );
  
  CREATE TABLE "special_communities_blocks_hero1_links_locales" (
  	"title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "special_communities_blocks_hero1" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_asset_id" varchar,
  	"background_type" "enum_bg_type" DEFAULT 'none',
  	"background_ccm_color" "enum_bg_ccm_color",
  	"background_color" varchar,
  	"background_gradient_direction" "enum_bg_gradient_direction" DEFAULT 'to-r',
  	"background_gradient_start_color" varchar,
  	"background_gradient_end_color" varchar,
  	"background_svg_pattern_id" varchar,
  	"background_image_asset_id" varchar,
  	"background_light_text" boolean DEFAULT false,
  	"background_blob_accent" boolean DEFAULT false,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"image_position" "enum_special_communities_blocks_hero1_image_position" DEFAULT 'right',
  	"chapter_kind" "enum_special_communities_blocks_hero1_chapter_chapter_kind" DEFAULT 'none',
  	"block_name" varchar
  );
  
  CREATE TABLE "special_communities_blocks_hero1_locales" (
  	"tag_line" varchar,
  	"title" varchar,
  	"body" jsonb,
  	"image_alt" varchar,
  	"background_image_alt" varchar,
  	"chapter_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "special_communities_blocks_hero2_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"href" varchar,
  	"target" boolean,
  	"button_variant_variant" "enum_btn_variant" DEFAULT 'default',
  	"button_variant_size" "enum_btn_size" DEFAULT 'default',
  	"button_variant_stroke" "enum_btn_stroke" DEFAULT 'none'
  );
  
  CREATE TABLE "special_communities_blocks_hero2_links_locales" (
  	"title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "special_communities_blocks_hero2" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"background_type" "enum_bg_type" DEFAULT 'none',
  	"background_ccm_color" "enum_bg_ccm_color",
  	"background_color" varchar,
  	"background_gradient_direction" "enum_bg_gradient_direction" DEFAULT 'to-r',
  	"background_gradient_start_color" varchar,
  	"background_gradient_end_color" varchar,
  	"background_svg_pattern_id" varchar,
  	"background_image_asset_id" varchar,
  	"background_light_text" boolean DEFAULT false,
  	"background_blob_accent" boolean DEFAULT false,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"chapter_kind" "enum_special_communities_blocks_hero2_chapter_chapter_kind" DEFAULT 'none',
  	"block_name" varchar
  );
  
  CREATE TABLE "special_communities_blocks_hero2_locales" (
  	"tag_line" varchar,
  	"title" varchar,
  	"body" jsonb,
  	"background_image_alt" varchar,
  	"chapter_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "special_communities_blocks_section_header" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"section_width" "enum_special_communities_blocks_section_header_section_width" DEFAULT 'default',
  	"stack_align" "enum_special_communities_blocks_section_header_stack_align" DEFAULT 'left',
  	"chapter_kind" "enum_special_communities_blocks_section_header_cha_wlu1hi" DEFAULT 'none',
  	"block_name" varchar
  );
  
  CREATE TABLE "special_communities_blocks_section_header_locales" (
  	"tag_line" varchar,
  	"title" varchar,
  	"description" varchar,
  	"chapter_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "special_communities_blocks_split_content" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"sticky" boolean DEFAULT false,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"link_href" varchar,
  	"link_target" boolean,
  	"link_button_variant_variant" "enum_btn_variant" DEFAULT 'default',
  	"link_button_variant_size" "enum_btn_size" DEFAULT 'default',
  	"link_button_variant_stroke" "enum_btn_stroke" DEFAULT 'none',
  	"block_name" varchar
  );
  
  CREATE TABLE "special_communities_blocks_split_content_locales" (
  	"tag_line" varchar,
  	"title" varchar,
  	"body" jsonb,
  	"link_title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "special_communities_blocks_split_image" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_asset_id" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "special_communities_blocks_split_image_locales" (
  	"image_alt" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "special_communities_blocks_split_row" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"no_gap" boolean DEFAULT false,
  	"chapter_kind" "enum_special_communities_blocks_split_row_chapter_chapter_kind" DEFAULT 'none',
  	"block_name" varchar
  );
  
  CREATE TABLE "special_communities_blocks_split_row_locales" (
  	"chapter_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "special_communities_blocks_text_section" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"width" "enum_special_communities_blocks_text_section_width" DEFAULT 'reading',
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"chapter_kind" "enum_special_communities_blocks_text_section_chapt_adq6k4" DEFAULT 'none',
  	"block_name" varchar
  );
  
  CREATE TABLE "special_communities_blocks_text_section_locales" (
  	"body" jsonb,
  	"chapter_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "special_communities_blocks_pictures_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" varchar,
  	"credit" varchar
  );
  
  CREATE TABLE "special_communities_blocks_pictures_items_locales" (
  	"alt" varchar,
  	"caption" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "special_communities_blocks_pictures" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"layout" "enum_special_communities_blocks_pictures_layout" DEFAULT 'grid',
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"chapter_kind" "enum_special_communities_blocks_pictures_chapter_chapter_kind" DEFAULT 'none',
  	"block_name" varchar
  );
  
  CREATE TABLE "special_communities_blocks_pictures_locales" (
  	"heading" varchar,
  	"chapter_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "special_communities_blocks_carousel1_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"asset_id" varchar
  );
  
  CREATE TABLE "special_communities_blocks_carousel1_images_locales" (
  	"alt" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "special_communities_blocks_carousel1" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"size" "enum_special_communities_blocks_carousel1_size" DEFAULT 'one',
  	"indicators" "enum_special_communities_blocks_carousel1_indicators" DEFAULT 'dots',
  	"background_type" "enum_bg_type" DEFAULT 'none',
  	"background_ccm_color" "enum_bg_ccm_color",
  	"background_color" varchar,
  	"background_gradient_direction" "enum_bg_gradient_direction" DEFAULT 'to-r',
  	"background_gradient_start_color" varchar,
  	"background_gradient_end_color" varchar,
  	"background_svg_pattern_id" varchar,
  	"background_image_asset_id" varchar,
  	"background_light_text" boolean DEFAULT false,
  	"background_blob_accent" boolean DEFAULT false,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"chapter_kind" "enum_special_communities_blocks_carousel1_chapter_chapter_kind" DEFAULT 'none',
  	"block_name" varchar
  );
  
  CREATE TABLE "special_communities_blocks_carousel1_locales" (
  	"title" varchar,
  	"description" varchar,
  	"background_image_alt" varchar,
  	"chapter_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "special_communities_blocks_timeline_row_timelines" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "special_communities_blocks_timeline_row_timelines_locales" (
  	"title" varchar,
  	"tag_line" varchar,
  	"body" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "special_communities_blocks_timeline_row" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"chapter_kind" "enum_special_communities_blocks_timeline_row_chapt_vwidid" DEFAULT 'none',
  	"block_name" varchar
  );
  
  CREATE TABLE "special_communities_blocks_timeline_row_locales" (
  	"chapter_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "special_communities_blocks_faqs_faqs" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "special_communities_blocks_faqs_faqs_locales" (
  	"title" varchar,
  	"body" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "special_communities_blocks_faqs" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"chapter_kind" "enum_special_communities_blocks_faqs_chapter_chapter_kind" DEFAULT 'none',
  	"block_name" varchar
  );
  
  CREATE TABLE "special_communities_blocks_faqs_locales" (
  	"chapter_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "special_communities_blocks_content_feed_kinds" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_special_communities_blocks_content_feed_kinds",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "special_communities_blocks_content_feed_filters_regions" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_special_communities_blocks_content_feed_filte_1khedty",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "special_communities_blocks_content_feed" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"fill" "enum_special_communities_blocks_content_feed_fill" DEFAULT 'automatic',
  	"filters_featured_only" boolean,
  	"filters_upcoming_only" boolean,
  	"sort" "enum_special_communities_blocks_content_feed_sort" DEFAULT 'newest',
  	"count" numeric DEFAULT 6,
  	"layout" "enum_special_communities_blocks_content_feed_layout" DEFAULT 'grid',
  	"view_all_show" boolean DEFAULT true,
  	"view_all_href" varchar,
  	"chapter_kind" "enum_special_communities_blocks_content_feed_chapt_1r32k67" DEFAULT 'none',
  	"block_name" varchar
  );
  
  CREATE TABLE "special_communities_blocks_content_feed_locales" (
  	"heading" varchar,
  	"intro" varchar,
  	"view_all_label" varchar,
  	"empty_title" varchar,
  	"empty_text" varchar,
  	"chapter_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "special_communities_blocks_key_figures_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "special_communities_blocks_key_figures_items_locales" (
  	"value" varchar,
  	"label" varchar,
  	"note" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "special_communities_blocks_key_figures" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"chapter_kind" "enum_special_communities_blocks_key_figures_chapte_gk2d9q" DEFAULT 'none',
  	"block_name" varchar
  );
  
  CREATE TABLE "special_communities_blocks_key_figures_locales" (
  	"heading" varchar,
  	"source" varchar,
  	"chapter_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "special_communities_blocks_chart_annotations" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"at_label" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "special_communities_blocks_chart" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"chart_type" "enum_special_communities_blocks_chart_chart_type" DEFAULT 'bar',
  	"threshold_value" numeric,
  	"threshold_label" varchar,
  	"source_url" varchar,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"chapter_kind" "enum_special_communities_blocks_chart_chapter_chapter_kind" DEFAULT 'none',
  	"block_name" varchar
  );
  
  CREATE TABLE "special_communities_blocks_chart_locales" (
  	"heading" varchar,
  	"data" varchar,
  	"highlight" varchar,
  	"unit" varchar,
  	"alt" varchar,
  	"caption" varchar,
  	"source" varchar,
  	"chapter_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "special_communities_blocks_data_table" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"highlight" varchar,
  	"first_column_labels" boolean DEFAULT true,
  	"source_url" varchar,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"chapter_kind" "enum_special_communities_blocks_data_table_chapter_chapter_kind" DEFAULT 'none',
  	"block_name" varchar
  );
  
  CREATE TABLE "special_communities_blocks_data_table_locales" (
  	"heading" varchar,
  	"data" varchar,
  	"caption" varchar,
  	"source" varchar,
  	"chapter_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "special_communities_blocks_events_calendar" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"upcoming_limit" numeric DEFAULT 6,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"chapter_kind" "enum_special_communities_blocks_events_calendar_ch_imanid" DEFAULT 'none',
  	"block_name" varchar
  );
  
  CREATE TABLE "special_communities_blocks_events_calendar_locales" (
  	"title" varchar,
  	"description" varchar,
  	"chapter_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "special_communities_blocks_people_widget" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"limit" numeric DEFAULT 12,
  	"region" "enum_special_communities_blocks_people_widget_region",
  	"chapter_kind" "enum_special_communities_blocks_people_widget_chap_rar4gt" DEFAULT 'none',
  	"block_name" varchar
  );
  
  CREATE TABLE "special_communities_blocks_people_widget_locales" (
  	"title" varchar,
  	"description" varchar,
  	"chapter_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "special_communities_blocks_grid_card" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_asset_id" varchar,
  	"link_href" varchar,
  	"link_target" boolean,
  	"link_button_variant_variant" "enum_btn_variant" DEFAULT 'default',
  	"link_button_variant_size" "enum_btn_size" DEFAULT 'default',
  	"link_button_variant_stroke" "enum_btn_stroke" DEFAULT 'none',
  	"block_name" varchar
  );
  
  CREATE TABLE "special_communities_blocks_grid_card_locales" (
  	"title" varchar,
  	"excerpt" varchar,
  	"image_alt" varchar,
  	"link_title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "special_communities_blocks_grid_agenda" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"agenda_id" varchar,
  	"show_tags" boolean DEFAULT true,
  	"show_download_buttons" boolean DEFAULT true,
  	"show_metadata" boolean DEFAULT true,
  	"block_name" varchar
  );
  
  CREATE TABLE "special_communities_blocks_grid_news" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"news_post_id" varchar,
  	"show_tags" boolean DEFAULT true,
  	"show_author" boolean DEFAULT true,
  	"show_metadata" boolean DEFAULT true,
  	"show_location" boolean DEFAULT false,
  	"block_name" varchar
  );
  
  CREATE TABLE "special_communities_blocks_grid_news_locales" (
  	"custom_excerpt" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "special_communities_blocks_grid_row" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"header_image_asset_id" varchar,
  	"mode" "enum_special_communities_blocks_grid_row_mode" DEFAULT 'manual',
  	"max_items" numeric DEFAULT 3,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"background_type" "enum_bg_type" DEFAULT 'none',
  	"background_ccm_color" "enum_bg_ccm_color",
  	"background_color" varchar,
  	"background_gradient_direction" "enum_bg_gradient_direction" DEFAULT 'to-r',
  	"background_gradient_start_color" varchar,
  	"background_gradient_end_color" varchar,
  	"background_svg_pattern_id" varchar,
  	"background_image_asset_id" varchar,
  	"background_light_text" boolean DEFAULT false,
  	"background_blob_accent" boolean DEFAULT false,
  	"grid_columns" "enum_special_communities_blocks_grid_row_grid_columns" DEFAULT 'grid-cols-3',
  	"card_variant" "enum_special_communities_blocks_grid_row_card_variant" DEFAULT 'classic',
  	"initial_display_count" numeric,
  	"chapter_kind" "enum_special_communities_blocks_grid_row_chapter_chapter_kind" DEFAULT 'none',
  	"block_name" varchar
  );
  
  CREATE TABLE "special_communities_blocks_grid_row_locales" (
  	"title" varchar,
  	"subtitle" varchar,
  	"description" jsonb,
  	"header_image_alt" varchar,
  	"background_image_alt" varchar,
  	"chapter_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "special_communities_blocks_region_map" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"show_region_stories" boolean DEFAULT true,
  	"chapter_kind" "enum_special_communities_blocks_region_map_chapter_chapter_kind" DEFAULT 'none',
  	"block_name" varchar
  );
  
  CREATE TABLE "special_communities_blocks_region_map_locales" (
  	"title" varchar,
  	"description" varchar,
  	"chapter_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "special_communities_blocks_community_carousel" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"show_members" boolean DEFAULT true,
  	"show_stories" boolean DEFAULT true,
  	"show_events" boolean DEFAULT true,
  	"show_faces" boolean DEFAULT true,
  	"show_latest" boolean DEFAULT true,
  	"autoplay" boolean DEFAULT true,
  	"speed" "enum_special_communities_blocks_community_carousel_speed" DEFAULT 'calm',
  	"chapter_kind" "enum_special_communities_blocks_community_carousel_1sc5q9l" DEFAULT 'none',
  	"block_name" varchar
  );
  
  CREATE TABLE "special_communities_blocks_community_carousel_locales" (
  	"heading" varchar,
  	"intro" varchar,
  	"chapter_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "special_communities_blocks_atlas_embed" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"region" "enum_special_communities_blocks_atlas_embed_region",
  	"show_breakdown" boolean DEFAULT true,
  	"chapter_kind" "enum_special_communities_blocks_atlas_embed_chapte_bgnk4e" DEFAULT 'none',
  	"block_name" varchar
  );
  
  CREATE TABLE "special_communities_blocks_atlas_embed_locales" (
  	"chapter_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "special_communities_blocks_cta1_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"href" varchar,
  	"target" boolean,
  	"button_variant_variant" "enum_btn_variant" DEFAULT 'default',
  	"button_variant_size" "enum_btn_size" DEFAULT 'default',
  	"button_variant_stroke" "enum_btn_stroke" DEFAULT 'none'
  );
  
  CREATE TABLE "special_communities_blocks_cta1_links_locales" (
  	"title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "special_communities_blocks_cta1" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"background_type" "enum_bg_type" DEFAULT 'none',
  	"background_ccm_color" "enum_bg_ccm_color",
  	"background_color" varchar,
  	"background_gradient_direction" "enum_bg_gradient_direction" DEFAULT 'to-r',
  	"background_gradient_start_color" varchar,
  	"background_gradient_end_color" varchar,
  	"background_svg_pattern_id" varchar,
  	"background_image_asset_id" varchar,
  	"background_light_text" boolean DEFAULT false,
  	"background_blob_accent" boolean DEFAULT false,
  	"section_width" "enum_special_communities_blocks_cta1_section_width" DEFAULT 'default',
  	"stack_align" "enum_special_communities_blocks_cta1_stack_align" DEFAULT 'left',
  	"chapter_kind" "enum_special_communities_blocks_cta1_chapter_chapter_kind" DEFAULT 'none',
  	"block_name" varchar
  );
  
  CREATE TABLE "special_communities_blocks_cta1_locales" (
  	"tag_line" varchar,
  	"title" varchar,
  	"body" jsonb,
  	"background_image_alt" varchar,
  	"chapter_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "special_communities_blocks_submit_story_banner" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"illustration_asset_id" varchar,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"chapter_kind" "enum_special_communities_blocks_submit_story_banne_jjbncy" DEFAULT 'none',
  	"block_name" varchar
  );
  
  CREATE TABLE "special_communities_blocks_submit_story_banner_locales" (
  	"title" varchar,
  	"subtitle" varchar,
  	"cta_label" varchar,
  	"illustration_alt" varchar,
  	"chapter_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "special_communities_blocks_form_newsletter" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"chapter_kind" "enum_special_communities_blocks_form_newsletter_ch_m2ged9" DEFAULT 'none',
  	"block_name" varchar
  );
  
  CREATE TABLE "special_communities_blocks_form_newsletter_locales" (
  	"consent_text" varchar,
  	"button_text" varchar,
  	"success_message" varchar,
  	"chapter_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "special_communities_blocks_logo_cloud1_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"asset_id" varchar,
  	"org_type" "enum_special_communities_blocks_logo_cloud1_images_org_type"
  );
  
  CREATE TABLE "special_communities_blocks_logo_cloud1_images_locales" (
  	"alt" varchar,
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "special_communities_blocks_logo_cloud1" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"layout" "enum_special_communities_blocks_logo_cloud1_layout" DEFAULT 'marquee',
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"motion_speed" "enum_special_communities_blocks_logo_cloud1_motion_speed" DEFAULT 'default',
  	"chapter_kind" "enum_special_communities_blocks_logo_cloud1_chapte_p2z0gt" DEFAULT 'none',
  	"block_name" varchar
  );
  
  CREATE TABLE "special_communities_blocks_logo_cloud1_locales" (
  	"title" varchar,
  	"description" varchar,
  	"chapter_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "special_communities_blocks_carousel2" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"chapter_kind" "enum_special_communities_blocks_carousel2_chapter_chapter_kind" DEFAULT 'none',
  	"block_name" varchar
  );
  
  CREATE TABLE "special_communities_blocks_carousel2_locales" (
  	"title" varchar,
  	"description" varchar,
  	"chapter_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "special_communities_blocks_community_header_2_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"href" varchar,
  	"target" boolean,
  	"button_variant_variant" "enum_btn_variant" DEFAULT 'default',
  	"button_variant_size" "enum_btn_size" DEFAULT 'default',
  	"button_variant_stroke" "enum_btn_stroke" DEFAULT 'none'
  );
  
  CREATE TABLE "special_communities_blocks_community_header_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"kicker" varchar,
  	"title" varchar,
  	"intro" varchar,
  	"image_asset_id" varchar,
  	"image_alt" varchar,
  	"accent" "enum_special_communities_blocks_community_header_2_accent" DEFAULT 'gold',
  	"show_numbers" boolean DEFAULT true,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"chapter_kind" "enum_special_communities_blocks_community_header_2_fwover" DEFAULT 'none',
  	"chapter_label" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "special_communities_blocks_hero1_2_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"href" varchar,
  	"target" boolean,
  	"button_variant_variant" "enum_btn_variant" DEFAULT 'default',
  	"button_variant_size" "enum_btn_size" DEFAULT 'default',
  	"button_variant_stroke" "enum_btn_stroke" DEFAULT 'none'
  );
  
  CREATE TABLE "special_communities_blocks_hero1_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"tag_line" varchar,
  	"title" varchar,
  	"body" jsonb,
  	"image_asset_id" varchar,
  	"image_alt" varchar,
  	"background_type" "enum_bg_type" DEFAULT 'none',
  	"background_ccm_color" "enum_bg_ccm_color",
  	"background_color" varchar,
  	"background_gradient_direction" "enum_bg_gradient_direction" DEFAULT 'to-r',
  	"background_gradient_start_color" varchar,
  	"background_gradient_end_color" varchar,
  	"background_svg_pattern_id" varchar,
  	"background_image_asset_id" varchar,
  	"background_image_alt" varchar,
  	"background_light_text" boolean DEFAULT false,
  	"background_blob_accent" boolean DEFAULT false,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"image_position" "enum_special_communities_blocks_hero1_2_image_position" DEFAULT 'right',
  	"chapter_kind" "enum_special_communities_blocks_hero1_2_chapter_chapter_kind" DEFAULT 'none',
  	"chapter_label" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "special_communities_blocks_hero2_2_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"href" varchar,
  	"target" boolean,
  	"button_variant_variant" "enum_btn_variant" DEFAULT 'default',
  	"button_variant_size" "enum_btn_size" DEFAULT 'default',
  	"button_variant_stroke" "enum_btn_stroke" DEFAULT 'none'
  );
  
  CREATE TABLE "special_communities_blocks_hero2_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"tag_line" varchar,
  	"title" varchar,
  	"body" jsonb,
  	"background_type" "enum_bg_type" DEFAULT 'none',
  	"background_ccm_color" "enum_bg_ccm_color",
  	"background_color" varchar,
  	"background_gradient_direction" "enum_bg_gradient_direction" DEFAULT 'to-r',
  	"background_gradient_start_color" varchar,
  	"background_gradient_end_color" varchar,
  	"background_svg_pattern_id" varchar,
  	"background_image_asset_id" varchar,
  	"background_image_alt" varchar,
  	"background_light_text" boolean DEFAULT false,
  	"background_blob_accent" boolean DEFAULT false,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"chapter_kind" "enum_special_communities_blocks_hero2_2_chapter_chapter_kind" DEFAULT 'none',
  	"chapter_label" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "special_communities_blocks_section_header_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"tag_line" varchar,
  	"title" varchar,
  	"description" varchar,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"section_width" "enum_special_communities_blocks_section_header_2_section_width" DEFAULT 'default',
  	"stack_align" "enum_special_communities_blocks_section_header_2_stack_align" DEFAULT 'left',
  	"chapter_kind" "enum_special_communities_blocks_section_header_2_c_1r6ny5x" DEFAULT 'none',
  	"chapter_label" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "special_communities_blocks_split_content_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"sticky" boolean DEFAULT false,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"tag_line" varchar,
  	"title" varchar,
  	"body" jsonb,
  	"link_title" varchar,
  	"link_href" varchar,
  	"link_target" boolean,
  	"link_button_variant_variant" "enum_btn_variant" DEFAULT 'default',
  	"link_button_variant_size" "enum_btn_size" DEFAULT 'default',
  	"link_button_variant_stroke" "enum_btn_stroke" DEFAULT 'none',
  	"block_name" varchar
  );
  
  CREATE TABLE "special_communities_blocks_split_image_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_asset_id" varchar,
  	"image_alt" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "special_communities_blocks_split_row_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"no_gap" boolean DEFAULT false,
  	"chapter_kind" "enum_special_communities_blocks_split_row_2_chapte_1k0z5t7" DEFAULT 'none',
  	"chapter_label" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "special_communities_blocks_text_section_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"body" jsonb,
  	"width" "enum_special_communities_blocks_text_section_2_width" DEFAULT 'reading',
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"chapter_kind" "enum_special_communities_blocks_text_section_2_cha_6f0fnn" DEFAULT 'none',
  	"chapter_label" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "special_communities_blocks_pictures_2_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" varchar,
  	"alt" varchar,
  	"caption" varchar,
  	"credit" varchar
  );
  
  CREATE TABLE "special_communities_blocks_pictures_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"layout" "enum_special_communities_blocks_pictures_2_layout" DEFAULT 'grid',
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"chapter_kind" "enum_special_communities_blocks_pictures_2_chapter_chapter_kind" DEFAULT 'none',
  	"chapter_label" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "special_communities_blocks_carousel1_2_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"asset_id" varchar,
  	"alt" varchar
  );
  
  CREATE TABLE "special_communities_blocks_carousel1_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"size" "enum_special_communities_blocks_carousel1_2_size" DEFAULT 'one',
  	"indicators" "enum_special_communities_blocks_carousel1_2_indicators" DEFAULT 'dots',
  	"background_type" "enum_bg_type" DEFAULT 'none',
  	"background_ccm_color" "enum_bg_ccm_color",
  	"background_color" varchar,
  	"background_gradient_direction" "enum_bg_gradient_direction" DEFAULT 'to-r',
  	"background_gradient_start_color" varchar,
  	"background_gradient_end_color" varchar,
  	"background_svg_pattern_id" varchar,
  	"background_image_asset_id" varchar,
  	"background_image_alt" varchar,
  	"background_light_text" boolean DEFAULT false,
  	"background_blob_accent" boolean DEFAULT false,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"chapter_kind" "enum_special_communities_blocks_carousel1_2_chapte_15t9zqd" DEFAULT 'none',
  	"chapter_label" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "special_communities_blocks_timeline_row_2_timelines" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"tag_line" varchar,
  	"body" jsonb
  );
  
  CREATE TABLE "special_communities_blocks_timeline_row_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"chapter_kind" "enum_special_communities_blocks_timeline_row_2_cha_1f3imsi" DEFAULT 'none',
  	"chapter_label" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "special_communities_blocks_faqs_2_faqs" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" jsonb
  );
  
  CREATE TABLE "special_communities_blocks_faqs_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"chapter_kind" "enum_special_communities_blocks_faqs_2_chapter_chapter_kind" DEFAULT 'none',
  	"chapter_label" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "special_communities_blocks_content_feed_2_kinds" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_special_communities_blocks_content_feed_2_kinds",
  	"locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "special_communities_blocks_content_feed_2_filters_regions" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_special_communities_blocks_content_feed_2_fil_19ta6q7",
  	"locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "special_communities_blocks_content_feed_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"fill" "enum_special_communities_blocks_content_feed_2_fill" DEFAULT 'automatic',
  	"filters_featured_only" boolean,
  	"filters_upcoming_only" boolean,
  	"sort" "enum_special_communities_blocks_content_feed_2_sort" DEFAULT 'newest',
  	"count" numeric DEFAULT 6,
  	"layout" "enum_special_communities_blocks_content_feed_2_layout" DEFAULT 'grid',
  	"view_all_show" boolean DEFAULT true,
  	"view_all_href" varchar,
  	"view_all_label" varchar,
  	"empty_title" varchar,
  	"empty_text" varchar,
  	"chapter_kind" "enum_special_communities_blocks_content_feed_2_cha_1fjpnfw" DEFAULT 'none',
  	"chapter_label" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "special_communities_blocks_key_figures_2_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"note" varchar
  );
  
  CREATE TABLE "special_communities_blocks_key_figures_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"source" varchar,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"chapter_kind" "enum_special_communities_blocks_key_figures_2_chap_15wuju5" DEFAULT 'none',
  	"chapter_label" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "special_communities_blocks_chart_2_annotations" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"at_label" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "special_communities_blocks_chart_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"chart_type" "enum_special_communities_blocks_chart_2_chart_type" DEFAULT 'bar',
  	"data" varchar,
  	"highlight" varchar,
  	"unit" varchar,
  	"alt" varchar,
  	"threshold_value" numeric,
  	"threshold_label" varchar,
  	"caption" varchar,
  	"source" varchar,
  	"source_url" varchar,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"chapter_kind" "enum_special_communities_blocks_chart_2_chapter_chapter_kind" DEFAULT 'none',
  	"chapter_label" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "special_communities_blocks_data_table_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"data" varchar,
  	"highlight" varchar,
  	"first_column_labels" boolean DEFAULT true,
  	"caption" varchar,
  	"source" varchar,
  	"source_url" varchar,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"chapter_kind" "enum_special_communities_blocks_data_table_2_chapt_18mmhqv" DEFAULT 'none',
  	"chapter_label" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "special_communities_blocks_events_calendar_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"upcoming_limit" numeric DEFAULT 6,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"chapter_kind" "enum_special_communities_blocks_events_calendar_2__1o7y11e" DEFAULT 'none',
  	"chapter_label" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "special_communities_blocks_people_widget_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"limit" numeric DEFAULT 12,
  	"region" "enum_special_communities_blocks_people_widget_2_region",
  	"chapter_kind" "enum_special_communities_blocks_people_widget_2_ch_glyu16" DEFAULT 'none',
  	"chapter_label" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "special_communities_blocks_grid_card_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"excerpt" varchar,
  	"image_asset_id" varchar,
  	"image_alt" varchar,
  	"link_title" varchar,
  	"link_href" varchar,
  	"link_target" boolean,
  	"link_button_variant_variant" "enum_btn_variant" DEFAULT 'default',
  	"link_button_variant_size" "enum_btn_size" DEFAULT 'default',
  	"link_button_variant_stroke" "enum_btn_stroke" DEFAULT 'none',
  	"block_name" varchar
  );
  
  CREATE TABLE "special_communities_blocks_grid_agenda_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"agenda_id" varchar,
  	"show_tags" boolean DEFAULT true,
  	"show_download_buttons" boolean DEFAULT true,
  	"show_metadata" boolean DEFAULT true,
  	"block_name" varchar
  );
  
  CREATE TABLE "special_communities_blocks_grid_news_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"news_post_id" varchar,
  	"show_tags" boolean DEFAULT true,
  	"show_author" boolean DEFAULT true,
  	"show_metadata" boolean DEFAULT true,
  	"show_location" boolean DEFAULT false,
  	"custom_excerpt" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "special_communities_blocks_grid_row_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"subtitle" varchar,
  	"description" jsonb,
  	"header_image_asset_id" varchar,
  	"header_image_alt" varchar,
  	"mode" "enum_special_communities_blocks_grid_row_2_mode" DEFAULT 'manual',
  	"max_items" numeric DEFAULT 3,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"background_type" "enum_bg_type" DEFAULT 'none',
  	"background_ccm_color" "enum_bg_ccm_color",
  	"background_color" varchar,
  	"background_gradient_direction" "enum_bg_gradient_direction" DEFAULT 'to-r',
  	"background_gradient_start_color" varchar,
  	"background_gradient_end_color" varchar,
  	"background_svg_pattern_id" varchar,
  	"background_image_asset_id" varchar,
  	"background_image_alt" varchar,
  	"background_light_text" boolean DEFAULT false,
  	"background_blob_accent" boolean DEFAULT false,
  	"grid_columns" "enum_special_communities_blocks_grid_row_2_grid_columns" DEFAULT 'grid-cols-3',
  	"card_variant" "enum_special_communities_blocks_grid_row_2_card_variant" DEFAULT 'classic',
  	"initial_display_count" numeric,
  	"chapter_kind" "enum_special_communities_blocks_grid_row_2_chapter_chapter_kind" DEFAULT 'none',
  	"chapter_label" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "special_communities_blocks_region_map_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"show_region_stories" boolean DEFAULT true,
  	"chapter_kind" "enum_special_communities_blocks_region_map_2_chapt_1sf3ah" DEFAULT 'none',
  	"chapter_label" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "special_communities_blocks_community_carousel_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"show_members" boolean DEFAULT true,
  	"show_stories" boolean DEFAULT true,
  	"show_events" boolean DEFAULT true,
  	"show_faces" boolean DEFAULT true,
  	"show_latest" boolean DEFAULT true,
  	"autoplay" boolean DEFAULT true,
  	"speed" "enum_special_communities_blocks_community_carousel_2_speed" DEFAULT 'calm',
  	"chapter_kind" "enum_special_communities_blocks_community_carousel_2081am" DEFAULT 'none',
  	"chapter_label" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "special_communities_blocks_atlas_embed_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"region" "enum_special_communities_blocks_atlas_embed_2_region",
  	"show_breakdown" boolean DEFAULT true,
  	"chapter_kind" "enum_special_communities_blocks_atlas_embed_2_chap_56oyvx" DEFAULT 'none',
  	"chapter_label" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "special_communities_blocks_cta1_2_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"href" varchar,
  	"target" boolean,
  	"button_variant_variant" "enum_btn_variant" DEFAULT 'default',
  	"button_variant_size" "enum_btn_size" DEFAULT 'default',
  	"button_variant_stroke" "enum_btn_stroke" DEFAULT 'none'
  );
  
  CREATE TABLE "special_communities_blocks_cta1_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"tag_line" varchar,
  	"title" varchar,
  	"body" jsonb,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"background_type" "enum_bg_type" DEFAULT 'none',
  	"background_ccm_color" "enum_bg_ccm_color",
  	"background_color" varchar,
  	"background_gradient_direction" "enum_bg_gradient_direction" DEFAULT 'to-r',
  	"background_gradient_start_color" varchar,
  	"background_gradient_end_color" varchar,
  	"background_svg_pattern_id" varchar,
  	"background_image_asset_id" varchar,
  	"background_image_alt" varchar,
  	"background_light_text" boolean DEFAULT false,
  	"background_blob_accent" boolean DEFAULT false,
  	"section_width" "enum_special_communities_blocks_cta1_2_section_width" DEFAULT 'default',
  	"stack_align" "enum_special_communities_blocks_cta1_2_stack_align" DEFAULT 'left',
  	"chapter_kind" "enum_special_communities_blocks_cta1_2_chapter_chapter_kind" DEFAULT 'none',
  	"chapter_label" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "special_communities_blocks_submit_story_banner_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"subtitle" varchar,
  	"cta_label" varchar,
  	"illustration_asset_id" varchar,
  	"illustration_alt" varchar,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"chapter_kind" "enum_special_communities_blocks_submit_story_banne_1x9hvt" DEFAULT 'none',
  	"chapter_label" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "special_communities_blocks_form_newsletter_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"consent_text" varchar,
  	"button_text" varchar,
  	"success_message" varchar,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"chapter_kind" "enum_special_communities_blocks_form_newsletter_2__1mvpmp6" DEFAULT 'none',
  	"chapter_label" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "special_communities_blocks_logo_cloud1_2_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"asset_id" varchar,
  	"alt" varchar,
  	"label" varchar,
  	"org_type" "enum_special_communities_blocks_logo_cloud1_2_images_org_type"
  );
  
  CREATE TABLE "special_communities_blocks_logo_cloud1_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"layout" "enum_special_communities_blocks_logo_cloud1_2_layout" DEFAULT 'marquee',
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"motion_speed" "enum_special_communities_blocks_logo_cloud1_2_motion_speed" DEFAULT 'default',
  	"chapter_kind" "enum_special_communities_blocks_logo_cloud1_2_chap_jfjwsq" DEFAULT 'none',
  	"chapter_label" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "special_communities_blocks_carousel2_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"chapter_kind" "enum_special_communities_blocks_carousel2_2_chapte_cz797i" DEFAULT 'none',
  	"chapter_label" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "special_communities" (
  	"id" varchar PRIMARY KEY NOT NULL,
  	"slug" varchar,
  	"card_image_asset_id" varchar,
  	"active" boolean DEFAULT true,
  	"order_rank" numeric DEFAULT 0,
  	"layout_per_language" boolean DEFAULT false,
  	"noindex" boolean DEFAULT false,
  	"og_image_asset_id" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_special_communities_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "special_communities_locales" (
  	"name" varchar,
  	"tagline" varchar,
  	"card_image_alt" varchar,
  	"meta_title" varchar,
  	"meta_description" varchar,
  	"og_image_alt" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "special_communities_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" varchar NOT NULL,
  	"path" varchar NOT NULL,
  	"locale" "_locales",
  	"tags_id" varchar,
  	"case_studies_id" varchar,
  	"news_posts_id" varchar,
  	"events_id" varchar,
  	"lived_experiences_id" varchar,
  	"research_outputs_id" varchar,
  	"agendas_id" varchar,
  	"regional_communities_id" varchar,
  	"organizations_id" varchar,
  	"testimonials_id" varchar
  );
  
  CREATE TABLE "_special_communities_v_blocks_community_header_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"href" varchar,
  	"target" boolean,
  	"button_variant_variant" "enum_btn_variant" DEFAULT 'default',
  	"button_variant_size" "enum_btn_size" DEFAULT 'default',
  	"button_variant_stroke" "enum_btn_stroke" DEFAULT 'none',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_special_communities_v_blocks_community_header_links_locales" (
  	"title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_special_communities_v_blocks_community_header" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_asset_id" varchar,
  	"accent" "enum__special_communities_v_blocks_community_header_accent" DEFAULT 'gold',
  	"show_numbers" boolean DEFAULT true,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"chapter_kind" "enum__special_communities_v_blocks_community_heade_luts1o" DEFAULT 'none',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_special_communities_v_blocks_community_header_locales" (
  	"kicker" varchar,
  	"title" varchar,
  	"intro" varchar,
  	"image_alt" varchar,
  	"chapter_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_special_communities_v_blocks_hero1_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"href" varchar,
  	"target" boolean,
  	"button_variant_variant" "enum_btn_variant" DEFAULT 'default',
  	"button_variant_size" "enum_btn_size" DEFAULT 'default',
  	"button_variant_stroke" "enum_btn_stroke" DEFAULT 'none',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_special_communities_v_blocks_hero1_links_locales" (
  	"title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_special_communities_v_blocks_hero1" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_asset_id" varchar,
  	"background_type" "enum_bg_type" DEFAULT 'none',
  	"background_ccm_color" "enum_bg_ccm_color",
  	"background_color" varchar,
  	"background_gradient_direction" "enum_bg_gradient_direction" DEFAULT 'to-r',
  	"background_gradient_start_color" varchar,
  	"background_gradient_end_color" varchar,
  	"background_svg_pattern_id" varchar,
  	"background_image_asset_id" varchar,
  	"background_light_text" boolean DEFAULT false,
  	"background_blob_accent" boolean DEFAULT false,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"image_position" "enum__special_communities_v_blocks_hero1_image_position" DEFAULT 'right',
  	"chapter_kind" "enum__special_communities_v_blocks_hero1_chapter_chapter_kind" DEFAULT 'none',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_special_communities_v_blocks_hero1_locales" (
  	"tag_line" varchar,
  	"title" varchar,
  	"body" jsonb,
  	"image_alt" varchar,
  	"background_image_alt" varchar,
  	"chapter_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_special_communities_v_blocks_hero2_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"href" varchar,
  	"target" boolean,
  	"button_variant_variant" "enum_btn_variant" DEFAULT 'default',
  	"button_variant_size" "enum_btn_size" DEFAULT 'default',
  	"button_variant_stroke" "enum_btn_stroke" DEFAULT 'none',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_special_communities_v_blocks_hero2_links_locales" (
  	"title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_special_communities_v_blocks_hero2" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"background_type" "enum_bg_type" DEFAULT 'none',
  	"background_ccm_color" "enum_bg_ccm_color",
  	"background_color" varchar,
  	"background_gradient_direction" "enum_bg_gradient_direction" DEFAULT 'to-r',
  	"background_gradient_start_color" varchar,
  	"background_gradient_end_color" varchar,
  	"background_svg_pattern_id" varchar,
  	"background_image_asset_id" varchar,
  	"background_light_text" boolean DEFAULT false,
  	"background_blob_accent" boolean DEFAULT false,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"chapter_kind" "enum__special_communities_v_blocks_hero2_chapter_chapter_kind" DEFAULT 'none',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_special_communities_v_blocks_hero2_locales" (
  	"tag_line" varchar,
  	"title" varchar,
  	"body" jsonb,
  	"background_image_alt" varchar,
  	"chapter_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_special_communities_v_blocks_section_header" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"section_width" "enum__special_communities_v_blocks_section_header_section_width" DEFAULT 'default',
  	"stack_align" "enum__special_communities_v_blocks_section_header_stack_align" DEFAULT 'left',
  	"chapter_kind" "enum__special_communities_v_blocks_section_header__1hvsace" DEFAULT 'none',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_special_communities_v_blocks_section_header_locales" (
  	"tag_line" varchar,
  	"title" varchar,
  	"description" varchar,
  	"chapter_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_special_communities_v_blocks_split_content" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"sticky" boolean DEFAULT false,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"link_href" varchar,
  	"link_target" boolean,
  	"link_button_variant_variant" "enum_btn_variant" DEFAULT 'default',
  	"link_button_variant_size" "enum_btn_size" DEFAULT 'default',
  	"link_button_variant_stroke" "enum_btn_stroke" DEFAULT 'none',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_special_communities_v_blocks_split_content_locales" (
  	"tag_line" varchar,
  	"title" varchar,
  	"body" jsonb,
  	"link_title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_special_communities_v_blocks_split_image" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_asset_id" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_special_communities_v_blocks_split_image_locales" (
  	"image_alt" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_special_communities_v_blocks_split_row" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"no_gap" boolean DEFAULT false,
  	"chapter_kind" "enum__special_communities_v_blocks_split_row_chapt_fot3s4" DEFAULT 'none',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_special_communities_v_blocks_split_row_locales" (
  	"chapter_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_special_communities_v_blocks_text_section" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"width" "enum__special_communities_v_blocks_text_section_width" DEFAULT 'reading',
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"chapter_kind" "enum__special_communities_v_blocks_text_section_ch_1x2rtu4" DEFAULT 'none',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_special_communities_v_blocks_text_section_locales" (
  	"body" jsonb,
  	"chapter_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_special_communities_v_blocks_pictures_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" varchar,
  	"credit" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_special_communities_v_blocks_pictures_items_locales" (
  	"alt" varchar,
  	"caption" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_special_communities_v_blocks_pictures" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"layout" "enum__special_communities_v_blocks_pictures_layout" DEFAULT 'grid',
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"chapter_kind" "enum__special_communities_v_blocks_pictures_chapte_17sh7so" DEFAULT 'none',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_special_communities_v_blocks_pictures_locales" (
  	"heading" varchar,
  	"chapter_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_special_communities_v_blocks_carousel1_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"asset_id" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_special_communities_v_blocks_carousel1_images_locales" (
  	"alt" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_special_communities_v_blocks_carousel1" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"size" "enum__special_communities_v_blocks_carousel1_size" DEFAULT 'one',
  	"indicators" "enum__special_communities_v_blocks_carousel1_indicators" DEFAULT 'dots',
  	"background_type" "enum_bg_type" DEFAULT 'none',
  	"background_ccm_color" "enum_bg_ccm_color",
  	"background_color" varchar,
  	"background_gradient_direction" "enum_bg_gradient_direction" DEFAULT 'to-r',
  	"background_gradient_start_color" varchar,
  	"background_gradient_end_color" varchar,
  	"background_svg_pattern_id" varchar,
  	"background_image_asset_id" varchar,
  	"background_light_text" boolean DEFAULT false,
  	"background_blob_accent" boolean DEFAULT false,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"chapter_kind" "enum__special_communities_v_blocks_carousel1_chapt_1jb29zi" DEFAULT 'none',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_special_communities_v_blocks_carousel1_locales" (
  	"title" varchar,
  	"description" varchar,
  	"background_image_alt" varchar,
  	"chapter_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_special_communities_v_blocks_timeline_row_timelines" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_special_communities_v_blocks_timeline_row_timelines_locales" (
  	"title" varchar,
  	"tag_line" varchar,
  	"body" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_special_communities_v_blocks_timeline_row" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"chapter_kind" "enum__special_communities_v_blocks_timeline_row_ch_366knx" DEFAULT 'none',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_special_communities_v_blocks_timeline_row_locales" (
  	"chapter_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_special_communities_v_blocks_faqs_faqs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_special_communities_v_blocks_faqs_faqs_locales" (
  	"title" varchar,
  	"body" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_special_communities_v_blocks_faqs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"chapter_kind" "enum__special_communities_v_blocks_faqs_chapter_chapter_kind" DEFAULT 'none',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_special_communities_v_blocks_faqs_locales" (
  	"chapter_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_special_communities_v_blocks_content_feed_kinds" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__special_communities_v_blocks_content_feed_kinds",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_special_communities_v_blocks_content_feed_filters_regions" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__special_communities_v_blocks_content_feed_fi_hqvnby",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_special_communities_v_blocks_content_feed" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"fill" "enum__special_communities_v_blocks_content_feed_fill" DEFAULT 'automatic',
  	"filters_featured_only" boolean,
  	"filters_upcoming_only" boolean,
  	"sort" "enum__special_communities_v_blocks_content_feed_sort" DEFAULT 'newest',
  	"count" numeric DEFAULT 6,
  	"layout" "enum__special_communities_v_blocks_content_feed_layout" DEFAULT 'grid',
  	"view_all_show" boolean DEFAULT true,
  	"view_all_href" varchar,
  	"chapter_kind" "enum__special_communities_v_blocks_content_feed_ch_1or7asn" DEFAULT 'none',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_special_communities_v_blocks_content_feed_locales" (
  	"heading" varchar,
  	"intro" varchar,
  	"view_all_label" varchar,
  	"empty_title" varchar,
  	"empty_text" varchar,
  	"chapter_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_special_communities_v_blocks_key_figures_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_special_communities_v_blocks_key_figures_items_locales" (
  	"value" varchar,
  	"label" varchar,
  	"note" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_special_communities_v_blocks_key_figures" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"chapter_kind" "enum__special_communities_v_blocks_key_figures_cha_1kk5odi" DEFAULT 'none',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_special_communities_v_blocks_key_figures_locales" (
  	"heading" varchar,
  	"source" varchar,
  	"chapter_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_special_communities_v_blocks_chart_annotations" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"at_label" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_special_communities_v_blocks_chart" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"chart_type" "enum__special_communities_v_blocks_chart_chart_type" DEFAULT 'bar',
  	"threshold_value" numeric,
  	"threshold_label" varchar,
  	"source_url" varchar,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"chapter_kind" "enum__special_communities_v_blocks_chart_chapter_chapter_kind" DEFAULT 'none',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_special_communities_v_blocks_chart_locales" (
  	"heading" varchar,
  	"data" varchar,
  	"highlight" varchar,
  	"unit" varchar,
  	"alt" varchar,
  	"caption" varchar,
  	"source" varchar,
  	"chapter_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_special_communities_v_blocks_data_table" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"highlight" varchar,
  	"first_column_labels" boolean DEFAULT true,
  	"source_url" varchar,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"chapter_kind" "enum__special_communities_v_blocks_data_table_chap_1fa5obs" DEFAULT 'none',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_special_communities_v_blocks_data_table_locales" (
  	"heading" varchar,
  	"data" varchar,
  	"caption" varchar,
  	"source" varchar,
  	"chapter_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_special_communities_v_blocks_events_calendar" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"upcoming_limit" numeric DEFAULT 6,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"chapter_kind" "enum__special_communities_v_blocks_events_calendar_mjmi7x" DEFAULT 'none',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_special_communities_v_blocks_events_calendar_locales" (
  	"title" varchar,
  	"description" varchar,
  	"chapter_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_special_communities_v_blocks_people_widget" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"limit" numeric DEFAULT 12,
  	"region" "enum__special_communities_v_blocks_people_widget_region",
  	"chapter_kind" "enum__special_communities_v_blocks_people_widget_c_q5cumt" DEFAULT 'none',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_special_communities_v_blocks_people_widget_locales" (
  	"title" varchar,
  	"description" varchar,
  	"chapter_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_special_communities_v_blocks_grid_card" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_asset_id" varchar,
  	"link_href" varchar,
  	"link_target" boolean,
  	"link_button_variant_variant" "enum_btn_variant" DEFAULT 'default',
  	"link_button_variant_size" "enum_btn_size" DEFAULT 'default',
  	"link_button_variant_stroke" "enum_btn_stroke" DEFAULT 'none',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_special_communities_v_blocks_grid_card_locales" (
  	"title" varchar,
  	"excerpt" varchar,
  	"image_alt" varchar,
  	"link_title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_special_communities_v_blocks_grid_agenda" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"agenda_id" varchar,
  	"show_tags" boolean DEFAULT true,
  	"show_download_buttons" boolean DEFAULT true,
  	"show_metadata" boolean DEFAULT true,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_special_communities_v_blocks_grid_news" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"news_post_id" varchar,
  	"show_tags" boolean DEFAULT true,
  	"show_author" boolean DEFAULT true,
  	"show_metadata" boolean DEFAULT true,
  	"show_location" boolean DEFAULT false,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_special_communities_v_blocks_grid_news_locales" (
  	"custom_excerpt" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_special_communities_v_blocks_grid_row" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"header_image_asset_id" varchar,
  	"mode" "enum__special_communities_v_blocks_grid_row_mode" DEFAULT 'manual',
  	"max_items" numeric DEFAULT 3,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"background_type" "enum_bg_type" DEFAULT 'none',
  	"background_ccm_color" "enum_bg_ccm_color",
  	"background_color" varchar,
  	"background_gradient_direction" "enum_bg_gradient_direction" DEFAULT 'to-r',
  	"background_gradient_start_color" varchar,
  	"background_gradient_end_color" varchar,
  	"background_svg_pattern_id" varchar,
  	"background_image_asset_id" varchar,
  	"background_light_text" boolean DEFAULT false,
  	"background_blob_accent" boolean DEFAULT false,
  	"grid_columns" "enum__special_communities_v_blocks_grid_row_grid_columns" DEFAULT 'grid-cols-3',
  	"card_variant" "enum__special_communities_v_blocks_grid_row_card_variant" DEFAULT 'classic',
  	"initial_display_count" numeric,
  	"chapter_kind" "enum__special_communities_v_blocks_grid_row_chapte_16dgvec" DEFAULT 'none',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_special_communities_v_blocks_grid_row_locales" (
  	"title" varchar,
  	"subtitle" varchar,
  	"description" jsonb,
  	"header_image_alt" varchar,
  	"background_image_alt" varchar,
  	"chapter_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_special_communities_v_blocks_region_map" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"show_region_stories" boolean DEFAULT true,
  	"chapter_kind" "enum__special_communities_v_blocks_region_map_chap_1ej4462" DEFAULT 'none',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_special_communities_v_blocks_region_map_locales" (
  	"title" varchar,
  	"description" varchar,
  	"chapter_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_special_communities_v_blocks_community_carousel" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"show_members" boolean DEFAULT true,
  	"show_stories" boolean DEFAULT true,
  	"show_events" boolean DEFAULT true,
  	"show_faces" boolean DEFAULT true,
  	"show_latest" boolean DEFAULT true,
  	"autoplay" boolean DEFAULT true,
  	"speed" "enum__special_communities_v_blocks_community_carousel_speed" DEFAULT 'calm',
  	"chapter_kind" "enum__special_communities_v_blocks_community_carou_dcpb0x" DEFAULT 'none',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_special_communities_v_blocks_community_carousel_locales" (
  	"heading" varchar,
  	"intro" varchar,
  	"chapter_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_special_communities_v_blocks_atlas_embed" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"region" "enum__special_communities_v_blocks_atlas_embed_region",
  	"show_breakdown" boolean DEFAULT true,
  	"chapter_kind" "enum__special_communities_v_blocks_atlas_embed_cha_k7oirq" DEFAULT 'none',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_special_communities_v_blocks_atlas_embed_locales" (
  	"chapter_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_special_communities_v_blocks_cta1_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"href" varchar,
  	"target" boolean,
  	"button_variant_variant" "enum_btn_variant" DEFAULT 'default',
  	"button_variant_size" "enum_btn_size" DEFAULT 'default',
  	"button_variant_stroke" "enum_btn_stroke" DEFAULT 'none',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_special_communities_v_blocks_cta1_links_locales" (
  	"title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_special_communities_v_blocks_cta1" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"background_type" "enum_bg_type" DEFAULT 'none',
  	"background_ccm_color" "enum_bg_ccm_color",
  	"background_color" varchar,
  	"background_gradient_direction" "enum_bg_gradient_direction" DEFAULT 'to-r',
  	"background_gradient_start_color" varchar,
  	"background_gradient_end_color" varchar,
  	"background_svg_pattern_id" varchar,
  	"background_image_asset_id" varchar,
  	"background_light_text" boolean DEFAULT false,
  	"background_blob_accent" boolean DEFAULT false,
  	"section_width" "enum__special_communities_v_blocks_cta1_section_width" DEFAULT 'default',
  	"stack_align" "enum__special_communities_v_blocks_cta1_stack_align" DEFAULT 'left',
  	"chapter_kind" "enum__special_communities_v_blocks_cta1_chapter_chapter_kind" DEFAULT 'none',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_special_communities_v_blocks_cta1_locales" (
  	"tag_line" varchar,
  	"title" varchar,
  	"body" jsonb,
  	"background_image_alt" varchar,
  	"chapter_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_special_communities_v_blocks_submit_story_banner" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"illustration_asset_id" varchar,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"chapter_kind" "enum__special_communities_v_blocks_submit_story_ba_1j6qjsq" DEFAULT 'none',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_special_communities_v_blocks_submit_story_banner_locales" (
  	"title" varchar,
  	"subtitle" varchar,
  	"cta_label" varchar,
  	"illustration_alt" varchar,
  	"chapter_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_special_communities_v_blocks_form_newsletter" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"chapter_kind" "enum__special_communities_v_blocks_form_newsletter_b9cx0l" DEFAULT 'none',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_special_communities_v_blocks_form_newsletter_locales" (
  	"consent_text" varchar,
  	"button_text" varchar,
  	"success_message" varchar,
  	"chapter_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_special_communities_v_blocks_logo_cloud1_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"asset_id" varchar,
  	"org_type" "enum__special_communities_v_blocks_logo_cloud1_images_org_type",
  	"_uuid" varchar
  );
  
  CREATE TABLE "_special_communities_v_blocks_logo_cloud1_images_locales" (
  	"alt" varchar,
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_special_communities_v_blocks_logo_cloud1" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"layout" "enum__special_communities_v_blocks_logo_cloud1_layout" DEFAULT 'marquee',
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"motion_speed" "enum__special_communities_v_blocks_logo_cloud1_motion_speed" DEFAULT 'default',
  	"chapter_kind" "enum__special_communities_v_blocks_logo_cloud1_cha_xw73it" DEFAULT 'none',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_special_communities_v_blocks_logo_cloud1_locales" (
  	"title" varchar,
  	"description" varchar,
  	"chapter_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_special_communities_v_blocks_carousel2" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"chapter_kind" "enum__special_communities_v_blocks_carousel2_chapt_e7ottt" DEFAULT 'none',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_special_communities_v_blocks_carousel2_locales" (
  	"title" varchar,
  	"description" varchar,
  	"chapter_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_special_communities_v_blocks_community_header_2_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"href" varchar,
  	"target" boolean,
  	"button_variant_variant" "enum_btn_variant" DEFAULT 'default',
  	"button_variant_size" "enum_btn_size" DEFAULT 'default',
  	"button_variant_stroke" "enum_btn_stroke" DEFAULT 'none',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_special_communities_v_blocks_community_header_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"kicker" varchar,
  	"title" varchar,
  	"intro" varchar,
  	"image_asset_id" varchar,
  	"image_alt" varchar,
  	"accent" "enum__special_communities_v_blocks_community_header_2_accent" DEFAULT 'gold',
  	"show_numbers" boolean DEFAULT true,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"chapter_kind" "enum__special_communities_v_blocks_community_heade_1ex1oez" DEFAULT 'none',
  	"chapter_label" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_special_communities_v_blocks_hero1_2_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"href" varchar,
  	"target" boolean,
  	"button_variant_variant" "enum_btn_variant" DEFAULT 'default',
  	"button_variant_size" "enum_btn_size" DEFAULT 'default',
  	"button_variant_stroke" "enum_btn_stroke" DEFAULT 'none',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_special_communities_v_blocks_hero1_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"tag_line" varchar,
  	"title" varchar,
  	"body" jsonb,
  	"image_asset_id" varchar,
  	"image_alt" varchar,
  	"background_type" "enum_bg_type" DEFAULT 'none',
  	"background_ccm_color" "enum_bg_ccm_color",
  	"background_color" varchar,
  	"background_gradient_direction" "enum_bg_gradient_direction" DEFAULT 'to-r',
  	"background_gradient_start_color" varchar,
  	"background_gradient_end_color" varchar,
  	"background_svg_pattern_id" varchar,
  	"background_image_asset_id" varchar,
  	"background_image_alt" varchar,
  	"background_light_text" boolean DEFAULT false,
  	"background_blob_accent" boolean DEFAULT false,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"image_position" "enum__special_communities_v_blocks_hero1_2_image_position" DEFAULT 'right',
  	"chapter_kind" "enum__special_communities_v_blocks_hero1_2_chapter_chapter_kind" DEFAULT 'none',
  	"chapter_label" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_special_communities_v_blocks_hero2_2_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"href" varchar,
  	"target" boolean,
  	"button_variant_variant" "enum_btn_variant" DEFAULT 'default',
  	"button_variant_size" "enum_btn_size" DEFAULT 'default',
  	"button_variant_stroke" "enum_btn_stroke" DEFAULT 'none',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_special_communities_v_blocks_hero2_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"tag_line" varchar,
  	"title" varchar,
  	"body" jsonb,
  	"background_type" "enum_bg_type" DEFAULT 'none',
  	"background_ccm_color" "enum_bg_ccm_color",
  	"background_color" varchar,
  	"background_gradient_direction" "enum_bg_gradient_direction" DEFAULT 'to-r',
  	"background_gradient_start_color" varchar,
  	"background_gradient_end_color" varchar,
  	"background_svg_pattern_id" varchar,
  	"background_image_asset_id" varchar,
  	"background_image_alt" varchar,
  	"background_light_text" boolean DEFAULT false,
  	"background_blob_accent" boolean DEFAULT false,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"chapter_kind" "enum__special_communities_v_blocks_hero2_2_chapter_chapter_kind" DEFAULT 'none',
  	"chapter_label" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_special_communities_v_blocks_section_header_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"tag_line" varchar,
  	"title" varchar,
  	"description" varchar,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"section_width" "enum__special_communities_v_blocks_section_header__xzuvn5" DEFAULT 'default',
  	"stack_align" "enum__special_communities_v_blocks_section_header_2_stack_align" DEFAULT 'left',
  	"chapter_kind" "enum__special_communities_v_blocks_section_header__1a692ot" DEFAULT 'none',
  	"chapter_label" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_special_communities_v_blocks_split_content_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"sticky" boolean DEFAULT false,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"tag_line" varchar,
  	"title" varchar,
  	"body" jsonb,
  	"link_title" varchar,
  	"link_href" varchar,
  	"link_target" boolean,
  	"link_button_variant_variant" "enum_btn_variant" DEFAULT 'default',
  	"link_button_variant_size" "enum_btn_size" DEFAULT 'default',
  	"link_button_variant_stroke" "enum_btn_stroke" DEFAULT 'none',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_special_communities_v_blocks_split_image_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_asset_id" varchar,
  	"image_alt" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_special_communities_v_blocks_split_row_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"no_gap" boolean DEFAULT false,
  	"chapter_kind" "enum__special_communities_v_blocks_split_row_2_cha_1firkkz" DEFAULT 'none',
  	"chapter_label" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_special_communities_v_blocks_text_section_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"body" jsonb,
  	"width" "enum__special_communities_v_blocks_text_section_2_width" DEFAULT 'reading',
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"chapter_kind" "enum__special_communities_v_blocks_text_section_2__1pjexuz" DEFAULT 'none',
  	"chapter_label" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_special_communities_v_blocks_pictures_2_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" varchar,
  	"alt" varchar,
  	"caption" varchar,
  	"credit" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_special_communities_v_blocks_pictures_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"layout" "enum__special_communities_v_blocks_pictures_2_layout" DEFAULT 'grid',
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"chapter_kind" "enum__special_communities_v_blocks_pictures_2_chap_q4wtfj" DEFAULT 'none',
  	"chapter_label" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_special_communities_v_blocks_carousel1_2_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"asset_id" varchar,
  	"alt" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_special_communities_v_blocks_carousel1_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"size" "enum__special_communities_v_blocks_carousel1_2_size" DEFAULT 'one',
  	"indicators" "enum__special_communities_v_blocks_carousel1_2_indicators" DEFAULT 'dots',
  	"background_type" "enum_bg_type" DEFAULT 'none',
  	"background_ccm_color" "enum_bg_ccm_color",
  	"background_color" varchar,
  	"background_gradient_direction" "enum_bg_gradient_direction" DEFAULT 'to-r',
  	"background_gradient_start_color" varchar,
  	"background_gradient_end_color" varchar,
  	"background_svg_pattern_id" varchar,
  	"background_image_asset_id" varchar,
  	"background_image_alt" varchar,
  	"background_light_text" boolean DEFAULT false,
  	"background_blob_accent" boolean DEFAULT false,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"chapter_kind" "enum__special_communities_v_blocks_carousel1_2_cha_15dpfyl" DEFAULT 'none',
  	"chapter_label" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_special_communities_v_blocks_timeline_row_2_timelines" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"tag_line" varchar,
  	"body" jsonb,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_special_communities_v_blocks_timeline_row_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"chapter_kind" "enum__special_communities_v_blocks_timeline_row_2__9dy4lm" DEFAULT 'none',
  	"chapter_label" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_special_communities_v_blocks_faqs_2_faqs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" jsonb,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_special_communities_v_blocks_faqs_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"chapter_kind" "enum__special_communities_v_blocks_faqs_2_chapter_chapter_kind" DEFAULT 'none',
  	"chapter_label" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_special_communities_v_blocks_content_feed_2_kinds" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__special_communities_v_blocks_content_feed_2_kinds",
  	"locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_special_communities_v_blocks_content_feed_2_filters_regions" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__special_communities_v_blocks_content_feed_2__i4yfyv",
  	"locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_special_communities_v_blocks_content_feed_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"fill" "enum__special_communities_v_blocks_content_feed_2_fill" DEFAULT 'automatic',
  	"filters_featured_only" boolean,
  	"filters_upcoming_only" boolean,
  	"sort" "enum__special_communities_v_blocks_content_feed_2_sort" DEFAULT 'newest',
  	"count" numeric DEFAULT 6,
  	"layout" "enum__special_communities_v_blocks_content_feed_2_layout" DEFAULT 'grid',
  	"view_all_show" boolean DEFAULT true,
  	"view_all_href" varchar,
  	"view_all_label" varchar,
  	"empty_title" varchar,
  	"empty_text" varchar,
  	"chapter_kind" "enum__special_communities_v_blocks_content_feed_2__18xbtb8" DEFAULT 'none',
  	"chapter_label" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_special_communities_v_blocks_key_figures_2_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"note" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_special_communities_v_blocks_key_figures_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"source" varchar,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"chapter_kind" "enum__special_communities_v_blocks_key_figures_2_c_1x4z21h" DEFAULT 'none',
  	"chapter_label" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_special_communities_v_blocks_chart_2_annotations" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"at_label" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_special_communities_v_blocks_chart_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"chart_type" "enum__special_communities_v_blocks_chart_2_chart_type" DEFAULT 'bar',
  	"data" varchar,
  	"highlight" varchar,
  	"unit" varchar,
  	"alt" varchar,
  	"threshold_value" numeric,
  	"threshold_label" varchar,
  	"caption" varchar,
  	"source" varchar,
  	"source_url" varchar,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"chapter_kind" "enum__special_communities_v_blocks_chart_2_chapter_chapter_kind" DEFAULT 'none',
  	"chapter_label" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_special_communities_v_blocks_data_table_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"data" varchar,
  	"highlight" varchar,
  	"first_column_labels" boolean DEFAULT true,
  	"caption" varchar,
  	"source" varchar,
  	"source_url" varchar,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"chapter_kind" "enum__special_communities_v_blocks_data_table_2_ch_pfrn73" DEFAULT 'none',
  	"chapter_label" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_special_communities_v_blocks_events_calendar_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"upcoming_limit" numeric DEFAULT 6,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"chapter_kind" "enum__special_communities_v_blocks_events_calendar_mlov1m" DEFAULT 'none',
  	"chapter_label" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_special_communities_v_blocks_people_widget_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"limit" numeric DEFAULT 12,
  	"region" "enum__special_communities_v_blocks_people_widget_2_region",
  	"chapter_kind" "enum__special_communities_v_blocks_people_widget_2_1twh7ma" DEFAULT 'none',
  	"chapter_label" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_special_communities_v_blocks_grid_card_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"excerpt" varchar,
  	"image_asset_id" varchar,
  	"image_alt" varchar,
  	"link_title" varchar,
  	"link_href" varchar,
  	"link_target" boolean,
  	"link_button_variant_variant" "enum_btn_variant" DEFAULT 'default',
  	"link_button_variant_size" "enum_btn_size" DEFAULT 'default',
  	"link_button_variant_stroke" "enum_btn_stroke" DEFAULT 'none',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_special_communities_v_blocks_grid_agenda_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"agenda_id" varchar,
  	"show_tags" boolean DEFAULT true,
  	"show_download_buttons" boolean DEFAULT true,
  	"show_metadata" boolean DEFAULT true,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_special_communities_v_blocks_grid_news_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"news_post_id" varchar,
  	"show_tags" boolean DEFAULT true,
  	"show_author" boolean DEFAULT true,
  	"show_metadata" boolean DEFAULT true,
  	"show_location" boolean DEFAULT false,
  	"custom_excerpt" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_special_communities_v_blocks_grid_row_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"subtitle" varchar,
  	"description" jsonb,
  	"header_image_asset_id" varchar,
  	"header_image_alt" varchar,
  	"mode" "enum__special_communities_v_blocks_grid_row_2_mode" DEFAULT 'manual',
  	"max_items" numeric DEFAULT 3,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"background_type" "enum_bg_type" DEFAULT 'none',
  	"background_ccm_color" "enum_bg_ccm_color",
  	"background_color" varchar,
  	"background_gradient_direction" "enum_bg_gradient_direction" DEFAULT 'to-r',
  	"background_gradient_start_color" varchar,
  	"background_gradient_end_color" varchar,
  	"background_svg_pattern_id" varchar,
  	"background_image_asset_id" varchar,
  	"background_image_alt" varchar,
  	"background_light_text" boolean DEFAULT false,
  	"background_blob_accent" boolean DEFAULT false,
  	"grid_columns" "enum__special_communities_v_blocks_grid_row_2_grid_columns" DEFAULT 'grid-cols-3',
  	"card_variant" "enum__special_communities_v_blocks_grid_row_2_card_variant" DEFAULT 'classic',
  	"initial_display_count" numeric,
  	"chapter_kind" "enum__special_communities_v_blocks_grid_row_2_chap_h8voqr" DEFAULT 'none',
  	"chapter_label" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_special_communities_v_blocks_region_map_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"show_region_stories" boolean DEFAULT true,
  	"chapter_kind" "enum__special_communities_v_blocks_region_map_2_ch_1ls58b5" DEFAULT 'none',
  	"chapter_label" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_special_communities_v_blocks_community_carousel_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"show_members" boolean DEFAULT true,
  	"show_stories" boolean DEFAULT true,
  	"show_events" boolean DEFAULT true,
  	"show_faces" boolean DEFAULT true,
  	"show_latest" boolean DEFAULT true,
  	"autoplay" boolean DEFAULT true,
  	"speed" "enum__special_communities_v_blocks_community_carousel_2_speed" DEFAULT 'calm',
  	"chapter_kind" "enum__special_communities_v_blocks_community_carou_1amgwl2" DEFAULT 'none',
  	"chapter_label" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_special_communities_v_blocks_atlas_embed_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"region" "enum__special_communities_v_blocks_atlas_embed_2_region",
  	"show_breakdown" boolean DEFAULT true,
  	"chapter_kind" "enum__special_communities_v_blocks_atlas_embed_2_c_1062vn9" DEFAULT 'none',
  	"chapter_label" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_special_communities_v_blocks_cta1_2_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"href" varchar,
  	"target" boolean,
  	"button_variant_variant" "enum_btn_variant" DEFAULT 'default',
  	"button_variant_size" "enum_btn_size" DEFAULT 'default',
  	"button_variant_stroke" "enum_btn_stroke" DEFAULT 'none',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_special_communities_v_blocks_cta1_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"tag_line" varchar,
  	"title" varchar,
  	"body" jsonb,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"background_type" "enum_bg_type" DEFAULT 'none',
  	"background_ccm_color" "enum_bg_ccm_color",
  	"background_color" varchar,
  	"background_gradient_direction" "enum_bg_gradient_direction" DEFAULT 'to-r',
  	"background_gradient_start_color" varchar,
  	"background_gradient_end_color" varchar,
  	"background_svg_pattern_id" varchar,
  	"background_image_asset_id" varchar,
  	"background_image_alt" varchar,
  	"background_light_text" boolean DEFAULT false,
  	"background_blob_accent" boolean DEFAULT false,
  	"section_width" "enum__special_communities_v_blocks_cta1_2_section_width" DEFAULT 'default',
  	"stack_align" "enum__special_communities_v_blocks_cta1_2_stack_align" DEFAULT 'left',
  	"chapter_kind" "enum__special_communities_v_blocks_cta1_2_chapter_chapter_kind" DEFAULT 'none',
  	"chapter_label" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_special_communities_v_blocks_submit_story_banner_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"subtitle" varchar,
  	"cta_label" varchar,
  	"illustration_asset_id" varchar,
  	"illustration_alt" varchar,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"chapter_kind" "enum__special_communities_v_blocks_submit_story_ba_fynlpt" DEFAULT 'none',
  	"chapter_label" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_special_communities_v_blocks_form_newsletter_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"consent_text" varchar,
  	"button_text" varchar,
  	"success_message" varchar,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"chapter_kind" "enum__special_communities_v_blocks_form_newsletter_gnqmjm" DEFAULT 'none',
  	"chapter_label" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_special_communities_v_blocks_logo_cloud1_2_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"asset_id" varchar,
  	"alt" varchar,
  	"label" varchar,
  	"org_type" "enum__special_communities_v_blocks_logo_cloud1_2_i_m15jrg",
  	"_uuid" varchar
  );
  
  CREATE TABLE "_special_communities_v_blocks_logo_cloud1_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"layout" "enum__special_communities_v_blocks_logo_cloud1_2_layout" DEFAULT 'marquee',
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"motion_speed" "enum__special_communities_v_blocks_logo_cloud1_2_motion_speed" DEFAULT 'default',
  	"chapter_kind" "enum__special_communities_v_blocks_logo_cloud1_2_c_1lcgggi" DEFAULT 'none',
  	"chapter_label" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_special_communities_v_blocks_carousel2_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"chapter_kind" "enum__special_communities_v_blocks_carousel2_2_cha_1jeixnq" DEFAULT 'none',
  	"chapter_label" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_special_communities_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" varchar,
  	"version_slug" varchar,
  	"version_card_image_asset_id" varchar,
  	"version_active" boolean DEFAULT true,
  	"version_order_rank" numeric DEFAULT 0,
  	"version_layout_per_language" boolean DEFAULT false,
  	"version_noindex" boolean DEFAULT false,
  	"version_og_image_asset_id" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__special_communities_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__special_communities_v_published_locale",
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "_special_communities_v_locales" (
  	"version_name" varchar,
  	"version_tagline" varchar,
  	"version_card_image_alt" varchar,
  	"version_meta_title" varchar,
  	"version_meta_description" varchar,
  	"version_og_image_alt" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_special_communities_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"locale" "_locales",
  	"tags_id" varchar,
  	"case_studies_id" varchar,
  	"news_posts_id" varchar,
  	"events_id" varchar,
  	"lived_experiences_id" varchar,
  	"research_outputs_id" varchar,
  	"agendas_id" varchar,
  	"regional_communities_id" varchar,
  	"organizations_id" varchar,
  	"testimonials_id" varchar
  );
  
  CREATE TABLE "homepage_blocks_text_section" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"width" "enum_homepage_blocks_text_section_width" DEFAULT 'reading',
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "homepage_blocks_text_section_locales" (
  	"body" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "homepage_blocks_pictures_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" varchar,
  	"credit" varchar
  );
  
  CREATE TABLE "homepage_blocks_pictures_items_locales" (
  	"alt" varchar,
  	"caption" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "homepage_blocks_pictures" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"layout" "enum_homepage_blocks_pictures_layout" DEFAULT 'grid',
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "homepage_blocks_pictures_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "homepage_blocks_key_figures_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "homepage_blocks_key_figures_items_locales" (
  	"value" varchar,
  	"label" varchar,
  	"note" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "homepage_blocks_key_figures" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "homepage_blocks_key_figures_locales" (
  	"heading" varchar,
  	"source" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "homepage_blocks_chart_annotations" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"at_label" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "homepage_blocks_chart" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"chart_type" "enum_homepage_blocks_chart_chart_type" DEFAULT 'bar',
  	"threshold_value" numeric,
  	"threshold_label" varchar,
  	"source_url" varchar,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "homepage_blocks_chart_locales" (
  	"heading" varchar,
  	"data" varchar,
  	"highlight" varchar,
  	"unit" varchar,
  	"alt" varchar,
  	"caption" varchar,
  	"source" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "homepage_blocks_data_table" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"highlight" varchar,
  	"first_column_labels" boolean DEFAULT true,
  	"source_url" varchar,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "homepage_blocks_data_table_locales" (
  	"heading" varchar,
  	"data" varchar,
  	"caption" varchar,
  	"source" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "homepage_blocks_text_section_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"body" jsonb,
  	"width" "enum_homepage_blocks_text_section_2_width" DEFAULT 'reading',
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "homepage_blocks_pictures_2_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" varchar,
  	"alt" varchar,
  	"caption" varchar,
  	"credit" varchar
  );
  
  CREATE TABLE "homepage_blocks_pictures_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"layout" "enum_homepage_blocks_pictures_2_layout" DEFAULT 'grid',
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "homepage_blocks_key_figures_2_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"note" varchar
  );
  
  CREATE TABLE "homepage_blocks_key_figures_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"source" varchar,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "homepage_blocks_chart_2_annotations" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"at_label" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "homepage_blocks_chart_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"chart_type" "enum_homepage_blocks_chart_2_chart_type" DEFAULT 'bar',
  	"data" varchar,
  	"highlight" varchar,
  	"unit" varchar,
  	"alt" varchar,
  	"threshold_value" numeric,
  	"threshold_label" varchar,
  	"caption" varchar,
  	"source" varchar,
  	"source_url" varchar,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "homepage_blocks_data_table_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"data" varchar,
  	"highlight" varchar,
  	"first_column_labels" boolean DEFAULT true,
  	"caption" varchar,
  	"source" varchar,
  	"source_url" varchar,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "_homepage_v_blocks_text_section" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"width" "enum__homepage_v_blocks_text_section_width" DEFAULT 'reading',
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_homepage_v_blocks_text_section_locales" (
  	"body" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_homepage_v_blocks_pictures_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" varchar,
  	"credit" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_homepage_v_blocks_pictures_items_locales" (
  	"alt" varchar,
  	"caption" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_homepage_v_blocks_pictures" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"layout" "enum__homepage_v_blocks_pictures_layout" DEFAULT 'grid',
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_homepage_v_blocks_pictures_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_homepage_v_blocks_key_figures_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_homepage_v_blocks_key_figures_items_locales" (
  	"value" varchar,
  	"label" varchar,
  	"note" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_homepage_v_blocks_key_figures" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_homepage_v_blocks_key_figures_locales" (
  	"heading" varchar,
  	"source" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_homepage_v_blocks_chart_annotations" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"at_label" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_homepage_v_blocks_chart" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"chart_type" "enum__homepage_v_blocks_chart_chart_type" DEFAULT 'bar',
  	"threshold_value" numeric,
  	"threshold_label" varchar,
  	"source_url" varchar,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_homepage_v_blocks_chart_locales" (
  	"heading" varchar,
  	"data" varchar,
  	"highlight" varchar,
  	"unit" varchar,
  	"alt" varchar,
  	"caption" varchar,
  	"source" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_homepage_v_blocks_data_table" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"highlight" varchar,
  	"first_column_labels" boolean DEFAULT true,
  	"source_url" varchar,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_homepage_v_blocks_data_table_locales" (
  	"heading" varchar,
  	"data" varchar,
  	"caption" varchar,
  	"source" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_homepage_v_blocks_text_section_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"body" jsonb,
  	"width" "enum__homepage_v_blocks_text_section_2_width" DEFAULT 'reading',
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_homepage_v_blocks_pictures_2_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" varchar,
  	"alt" varchar,
  	"caption" varchar,
  	"credit" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_homepage_v_blocks_pictures_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"layout" "enum__homepage_v_blocks_pictures_2_layout" DEFAULT 'grid',
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_homepage_v_blocks_key_figures_2_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"note" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_homepage_v_blocks_key_figures_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"source" varchar,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_homepage_v_blocks_chart_2_annotations" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"at_label" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_homepage_v_blocks_chart_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"chart_type" "enum__homepage_v_blocks_chart_2_chart_type" DEFAULT 'bar',
  	"data" varchar,
  	"highlight" varchar,
  	"unit" varchar,
  	"alt" varchar,
  	"threshold_value" numeric,
  	"threshold_label" varchar,
  	"caption" varchar,
  	"source" varchar,
  	"source_url" varchar,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_homepage_v_blocks_data_table_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"data" varchar,
  	"highlight" varchar,
  	"first_column_labels" boolean DEFAULT true,
  	"caption" varchar,
  	"source" varchar,
  	"source_url" varchar,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  ALTER TABLE "pages_blocks_content_feed" ADD COLUMN "empty_title" varchar;
  ALTER TABLE "pages_blocks_content_feed" ADD COLUMN "empty_text" varchar;
  ALTER TABLE "pages_blocks_content_feed_2_locales" ADD COLUMN "empty_title" varchar;
  ALTER TABLE "pages_blocks_content_feed_2_locales" ADD COLUMN "empty_text" varchar;
  ALTER TABLE "_pages_v_blocks_content_feed" ADD COLUMN "empty_title" varchar;
  ALTER TABLE "_pages_v_blocks_content_feed" ADD COLUMN "empty_text" varchar;
  ALTER TABLE "_pages_v_blocks_content_feed_2_locales" ADD COLUMN "empty_title" varchar;
  ALTER TABLE "_pages_v_blocks_content_feed_2_locales" ADD COLUMN "empty_text" varchar;
  ALTER TABLE "regional_communities_blocks_community_header" ADD COLUMN "image_asset_id" varchar;
  ALTER TABLE "regional_communities_blocks_community_header" ADD COLUMN "accent" "enum_regional_communities_blocks_community_header_accent" DEFAULT 'gold';
  ALTER TABLE "regional_communities_blocks_community_header" ADD COLUMN "show_numbers" boolean DEFAULT true;
  ALTER TABLE "regional_communities_blocks_community_header_locales" ADD COLUMN "kicker" varchar;
  ALTER TABLE "regional_communities_blocks_community_header_locales" ADD COLUMN "title" varchar;
  ALTER TABLE "regional_communities_blocks_community_header_locales" ADD COLUMN "image_alt" varchar;
  ALTER TABLE "regional_communities_blocks_content_feed_locales" ADD COLUMN "empty_title" varchar;
  ALTER TABLE "regional_communities_blocks_content_feed_locales" ADD COLUMN "empty_text" varchar;
  ALTER TABLE "regional_communities_blocks_community_header_2" ADD COLUMN "kicker" varchar;
  ALTER TABLE "regional_communities_blocks_community_header_2" ADD COLUMN "title" varchar;
  ALTER TABLE "regional_communities_blocks_community_header_2" ADD COLUMN "image_asset_id" varchar;
  ALTER TABLE "regional_communities_blocks_community_header_2" ADD COLUMN "image_alt" varchar;
  ALTER TABLE "regional_communities_blocks_community_header_2" ADD COLUMN "accent" "enum_regional_communities_blocks_community_header_2_accent" DEFAULT 'gold';
  ALTER TABLE "regional_communities_blocks_community_header_2" ADD COLUMN "show_numbers" boolean DEFAULT true;
  ALTER TABLE "regional_communities_blocks_content_feed_2" ADD COLUMN "empty_title" varchar;
  ALTER TABLE "regional_communities_blocks_content_feed_2" ADD COLUMN "empty_text" varchar;
  ALTER TABLE "_regional_communities_v_blocks_community_header" ADD COLUMN "image_asset_id" varchar;
  ALTER TABLE "_regional_communities_v_blocks_community_header" ADD COLUMN "accent" "enum__regional_communities_v_blocks_community_header_accent" DEFAULT 'gold';
  ALTER TABLE "_regional_communities_v_blocks_community_header" ADD COLUMN "show_numbers" boolean DEFAULT true;
  ALTER TABLE "_regional_communities_v_blocks_community_header_locales" ADD COLUMN "kicker" varchar;
  ALTER TABLE "_regional_communities_v_blocks_community_header_locales" ADD COLUMN "title" varchar;
  ALTER TABLE "_regional_communities_v_blocks_community_header_locales" ADD COLUMN "image_alt" varchar;
  ALTER TABLE "_regional_communities_v_blocks_content_feed_locales" ADD COLUMN "empty_title" varchar;
  ALTER TABLE "_regional_communities_v_blocks_content_feed_locales" ADD COLUMN "empty_text" varchar;
  ALTER TABLE "_regional_communities_v_blocks_community_header_2" ADD COLUMN "kicker" varchar;
  ALTER TABLE "_regional_communities_v_blocks_community_header_2" ADD COLUMN "title" varchar;
  ALTER TABLE "_regional_communities_v_blocks_community_header_2" ADD COLUMN "image_asset_id" varchar;
  ALTER TABLE "_regional_communities_v_blocks_community_header_2" ADD COLUMN "image_alt" varchar;
  ALTER TABLE "_regional_communities_v_blocks_community_header_2" ADD COLUMN "accent" "enum__regional_communities_v_blocks_community_header_2_accent" DEFAULT 'gold';
  ALTER TABLE "_regional_communities_v_blocks_community_header_2" ADD COLUMN "show_numbers" boolean DEFAULT true;
  ALTER TABLE "_regional_communities_v_blocks_content_feed_2" ADD COLUMN "empty_title" varchar;
  ALTER TABLE "_regional_communities_v_blocks_content_feed_2" ADD COLUMN "empty_text" varchar;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "special_communities_id" varchar;
  ALTER TABLE "homepage_blocks_content_feed_locales" ADD COLUMN "empty_title" varchar;
  ALTER TABLE "homepage_blocks_content_feed_locales" ADD COLUMN "empty_text" varchar;
  ALTER TABLE "homepage_blocks_content_feed_2" ADD COLUMN "empty_title" varchar;
  ALTER TABLE "homepage_blocks_content_feed_2" ADD COLUMN "empty_text" varchar;
  ALTER TABLE "_homepage_v_blocks_content_feed_locales" ADD COLUMN "empty_title" varchar;
  ALTER TABLE "_homepage_v_blocks_content_feed_locales" ADD COLUMN "empty_text" varchar;
  ALTER TABLE "_homepage_v_blocks_content_feed_2" ADD COLUMN "empty_title" varchar;
  ALTER TABLE "_homepage_v_blocks_content_feed_2" ADD COLUMN "empty_text" varchar;
  ALTER TABLE "pages_blocks_text_section" ADD CONSTRAINT "pages_blocks_text_section_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_text_section_locales" ADD CONSTRAINT "pages_blocks_text_section_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_text_section"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_pictures_items" ADD CONSTRAINT "pages_blocks_pictures_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_pictures_items" ADD CONSTRAINT "pages_blocks_pictures_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_pictures"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_pictures_items_locales" ADD CONSTRAINT "pages_blocks_pictures_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_pictures_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_pictures" ADD CONSTRAINT "pages_blocks_pictures_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_pictures_locales" ADD CONSTRAINT "pages_blocks_pictures_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_pictures"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_key_figures_items" ADD CONSTRAINT "pages_blocks_key_figures_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_key_figures"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_key_figures_items_locales" ADD CONSTRAINT "pages_blocks_key_figures_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_key_figures_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_key_figures" ADD CONSTRAINT "pages_blocks_key_figures_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_key_figures_locales" ADD CONSTRAINT "pages_blocks_key_figures_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_key_figures"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_chart_annotations" ADD CONSTRAINT "pages_blocks_chart_annotations_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_chart"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_chart" ADD CONSTRAINT "pages_blocks_chart_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_chart_locales" ADD CONSTRAINT "pages_blocks_chart_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_chart"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_data_table" ADD CONSTRAINT "pages_blocks_data_table_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_data_table_locales" ADD CONSTRAINT "pages_blocks_data_table_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_data_table"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_text_section_2" ADD CONSTRAINT "pages_blocks_text_section_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_pictures_2_items" ADD CONSTRAINT "pages_blocks_pictures_2_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_pictures_2_items" ADD CONSTRAINT "pages_blocks_pictures_2_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_pictures_2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_pictures_2" ADD CONSTRAINT "pages_blocks_pictures_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_key_figures_2_items" ADD CONSTRAINT "pages_blocks_key_figures_2_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_key_figures_2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_key_figures_2" ADD CONSTRAINT "pages_blocks_key_figures_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_chart_2_annotations" ADD CONSTRAINT "pages_blocks_chart_2_annotations_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_chart_2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_chart_2" ADD CONSTRAINT "pages_blocks_chart_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_data_table_2" ADD CONSTRAINT "pages_blocks_data_table_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_text_section" ADD CONSTRAINT "_pages_v_blocks_text_section_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_text_section_locales" ADD CONSTRAINT "_pages_v_blocks_text_section_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_text_section"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_pictures_items" ADD CONSTRAINT "_pages_v_blocks_pictures_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_pictures_items" ADD CONSTRAINT "_pages_v_blocks_pictures_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_pictures"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_pictures_items_locales" ADD CONSTRAINT "_pages_v_blocks_pictures_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_pictures_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_pictures" ADD CONSTRAINT "_pages_v_blocks_pictures_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_pictures_locales" ADD CONSTRAINT "_pages_v_blocks_pictures_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_pictures"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_key_figures_items" ADD CONSTRAINT "_pages_v_blocks_key_figures_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_key_figures"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_key_figures_items_locales" ADD CONSTRAINT "_pages_v_blocks_key_figures_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_key_figures_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_key_figures" ADD CONSTRAINT "_pages_v_blocks_key_figures_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_key_figures_locales" ADD CONSTRAINT "_pages_v_blocks_key_figures_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_key_figures"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_chart_annotations" ADD CONSTRAINT "_pages_v_blocks_chart_annotations_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_chart"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_chart" ADD CONSTRAINT "_pages_v_blocks_chart_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_chart_locales" ADD CONSTRAINT "_pages_v_blocks_chart_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_chart"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_data_table" ADD CONSTRAINT "_pages_v_blocks_data_table_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_data_table_locales" ADD CONSTRAINT "_pages_v_blocks_data_table_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_data_table"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_text_section_2" ADD CONSTRAINT "_pages_v_blocks_text_section_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_pictures_2_items" ADD CONSTRAINT "_pages_v_blocks_pictures_2_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_pictures_2_items" ADD CONSTRAINT "_pages_v_blocks_pictures_2_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_pictures_2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_pictures_2" ADD CONSTRAINT "_pages_v_blocks_pictures_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_key_figures_2_items" ADD CONSTRAINT "_pages_v_blocks_key_figures_2_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_key_figures_2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_key_figures_2" ADD CONSTRAINT "_pages_v_blocks_key_figures_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_chart_2_annotations" ADD CONSTRAINT "_pages_v_blocks_chart_2_annotations_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_chart_2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_chart_2" ADD CONSTRAINT "_pages_v_blocks_chart_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_data_table_2" ADD CONSTRAINT "_pages_v_blocks_data_table_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "regional_communities_blocks_community_header_links" ADD CONSTRAINT "regional_communities_blocks_community_header_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."regional_communities_blocks_community_header"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "regional_communities_blocks_community_header_links_locales" ADD CONSTRAINT "regional_communities_blocks_community_header_links_locale_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."regional_communities_blocks_community_header_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "regional_communities_blocks_text_section" ADD CONSTRAINT "regional_communities_blocks_text_section_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."regional_communities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "regional_communities_blocks_text_section_locales" ADD CONSTRAINT "regional_communities_blocks_text_section_locales_parent_i_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."regional_communities_blocks_text_section"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "regional_communities_blocks_pictures_items" ADD CONSTRAINT "regional_communities_blocks_pictures_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "regional_communities_blocks_pictures_items" ADD CONSTRAINT "regional_communities_blocks_pictures_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."regional_communities_blocks_pictures"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "regional_communities_blocks_pictures_items_locales" ADD CONSTRAINT "regional_communities_blocks_pictures_items_locales_parent_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."regional_communities_blocks_pictures_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "regional_communities_blocks_pictures" ADD CONSTRAINT "regional_communities_blocks_pictures_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."regional_communities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "regional_communities_blocks_pictures_locales" ADD CONSTRAINT "regional_communities_blocks_pictures_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."regional_communities_blocks_pictures"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "regional_communities_blocks_key_figures_items" ADD CONSTRAINT "regional_communities_blocks_key_figures_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."regional_communities_blocks_key_figures"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "regional_communities_blocks_key_figures_items_locales" ADD CONSTRAINT "regional_communities_blocks_key_figures_items_locales_par_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."regional_communities_blocks_key_figures_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "regional_communities_blocks_key_figures" ADD CONSTRAINT "regional_communities_blocks_key_figures_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."regional_communities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "regional_communities_blocks_key_figures_locales" ADD CONSTRAINT "regional_communities_blocks_key_figures_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."regional_communities_blocks_key_figures"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "regional_communities_blocks_chart_annotations" ADD CONSTRAINT "regional_communities_blocks_chart_annotations_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."regional_communities_blocks_chart"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "regional_communities_blocks_chart" ADD CONSTRAINT "regional_communities_blocks_chart_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."regional_communities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "regional_communities_blocks_chart_locales" ADD CONSTRAINT "regional_communities_blocks_chart_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."regional_communities_blocks_chart"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "regional_communities_blocks_data_table" ADD CONSTRAINT "regional_communities_blocks_data_table_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."regional_communities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "regional_communities_blocks_data_table_locales" ADD CONSTRAINT "regional_communities_blocks_data_table_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."regional_communities_blocks_data_table"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "regional_communities_blocks_community_header_2_links" ADD CONSTRAINT "regional_communities_blocks_community_header_2_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."regional_communities_blocks_community_header_2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "regional_communities_blocks_text_section_2" ADD CONSTRAINT "regional_communities_blocks_text_section_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."regional_communities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "regional_communities_blocks_pictures_2_items" ADD CONSTRAINT "regional_communities_blocks_pictures_2_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "regional_communities_blocks_pictures_2_items" ADD CONSTRAINT "regional_communities_blocks_pictures_2_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."regional_communities_blocks_pictures_2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "regional_communities_blocks_pictures_2" ADD CONSTRAINT "regional_communities_blocks_pictures_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."regional_communities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "regional_communities_blocks_key_figures_2_items" ADD CONSTRAINT "regional_communities_blocks_key_figures_2_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."regional_communities_blocks_key_figures_2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "regional_communities_blocks_key_figures_2" ADD CONSTRAINT "regional_communities_blocks_key_figures_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."regional_communities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "regional_communities_blocks_chart_2_annotations" ADD CONSTRAINT "regional_communities_blocks_chart_2_annotations_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."regional_communities_blocks_chart_2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "regional_communities_blocks_chart_2" ADD CONSTRAINT "regional_communities_blocks_chart_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."regional_communities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "regional_communities_blocks_data_table_2" ADD CONSTRAINT "regional_communities_blocks_data_table_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."regional_communities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_regional_communities_v_blocks_community_header_links" ADD CONSTRAINT "_regional_communities_v_blocks_community_header_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_regional_communities_v_blocks_community_header"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_regional_communities_v_blocks_community_header_links_locales" ADD CONSTRAINT "_regional_communities_v_blocks_community_header_links_loc_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_regional_communities_v_blocks_community_header_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_regional_communities_v_blocks_text_section" ADD CONSTRAINT "_regional_communities_v_blocks_text_section_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_regional_communities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_regional_communities_v_blocks_text_section_locales" ADD CONSTRAINT "_regional_communities_v_blocks_text_section_locales_paren_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_regional_communities_v_blocks_text_section"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_regional_communities_v_blocks_pictures_items" ADD CONSTRAINT "_regional_communities_v_blocks_pictures_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_regional_communities_v_blocks_pictures_items" ADD CONSTRAINT "_regional_communities_v_blocks_pictures_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_regional_communities_v_blocks_pictures"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_regional_communities_v_blocks_pictures_items_locales" ADD CONSTRAINT "_regional_communities_v_blocks_pictures_items_locales_par_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_regional_communities_v_blocks_pictures_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_regional_communities_v_blocks_pictures" ADD CONSTRAINT "_regional_communities_v_blocks_pictures_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_regional_communities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_regional_communities_v_blocks_pictures_locales" ADD CONSTRAINT "_regional_communities_v_blocks_pictures_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_regional_communities_v_blocks_pictures"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_regional_communities_v_blocks_key_figures_items" ADD CONSTRAINT "_regional_communities_v_blocks_key_figures_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_regional_communities_v_blocks_key_figures"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_regional_communities_v_blocks_key_figures_items_locales" ADD CONSTRAINT "_regional_communities_v_blocks_key_figures_items_locales__fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_regional_communities_v_blocks_key_figures_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_regional_communities_v_blocks_key_figures" ADD CONSTRAINT "_regional_communities_v_blocks_key_figures_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_regional_communities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_regional_communities_v_blocks_key_figures_locales" ADD CONSTRAINT "_regional_communities_v_blocks_key_figures_locales_parent_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_regional_communities_v_blocks_key_figures"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_regional_communities_v_blocks_chart_annotations" ADD CONSTRAINT "_regional_communities_v_blocks_chart_annotations_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_regional_communities_v_blocks_chart"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_regional_communities_v_blocks_chart" ADD CONSTRAINT "_regional_communities_v_blocks_chart_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_regional_communities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_regional_communities_v_blocks_chart_locales" ADD CONSTRAINT "_regional_communities_v_blocks_chart_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_regional_communities_v_blocks_chart"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_regional_communities_v_blocks_data_table" ADD CONSTRAINT "_regional_communities_v_blocks_data_table_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_regional_communities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_regional_communities_v_blocks_data_table_locales" ADD CONSTRAINT "_regional_communities_v_blocks_data_table_locales_parent__fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_regional_communities_v_blocks_data_table"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_regional_communities_v_blocks_community_header_2_links" ADD CONSTRAINT "_regional_communities_v_blocks_community_header_2_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_regional_communities_v_blocks_community_header_2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_regional_communities_v_blocks_text_section_2" ADD CONSTRAINT "_regional_communities_v_blocks_text_section_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_regional_communities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_regional_communities_v_blocks_pictures_2_items" ADD CONSTRAINT "_regional_communities_v_blocks_pictures_2_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_regional_communities_v_blocks_pictures_2_items" ADD CONSTRAINT "_regional_communities_v_blocks_pictures_2_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_regional_communities_v_blocks_pictures_2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_regional_communities_v_blocks_pictures_2" ADD CONSTRAINT "_regional_communities_v_blocks_pictures_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_regional_communities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_regional_communities_v_blocks_key_figures_2_items" ADD CONSTRAINT "_regional_communities_v_blocks_key_figures_2_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_regional_communities_v_blocks_key_figures_2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_regional_communities_v_blocks_key_figures_2" ADD CONSTRAINT "_regional_communities_v_blocks_key_figures_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_regional_communities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_regional_communities_v_blocks_chart_2_annotations" ADD CONSTRAINT "_regional_communities_v_blocks_chart_2_annotations_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_regional_communities_v_blocks_chart_2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_regional_communities_v_blocks_chart_2" ADD CONSTRAINT "_regional_communities_v_blocks_chart_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_regional_communities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_regional_communities_v_blocks_data_table_2" ADD CONSTRAINT "_regional_communities_v_blocks_data_table_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_regional_communities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_community_header_links" ADD CONSTRAINT "special_communities_blocks_community_header_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities_blocks_community_header"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_community_header_links_locales" ADD CONSTRAINT "special_communities_blocks_community_header_links_locales_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities_blocks_community_header_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_community_header" ADD CONSTRAINT "special_communities_blocks_community_header_image_asset_id_media_id_fk" FOREIGN KEY ("image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_community_header" ADD CONSTRAINT "special_communities_blocks_community_header_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_community_header_locales" ADD CONSTRAINT "special_communities_blocks_community_header_locales_paren_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities_blocks_community_header"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_hero1_links" ADD CONSTRAINT "special_communities_blocks_hero1_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities_blocks_hero1"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_hero1_links_locales" ADD CONSTRAINT "special_communities_blocks_hero1_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities_blocks_hero1_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_hero1" ADD CONSTRAINT "special_communities_blocks_hero1_image_asset_id_media_id_fk" FOREIGN KEY ("image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_hero1" ADD CONSTRAINT "special_communities_blocks_hero1_background_svg_pattern_id_media_id_fk" FOREIGN KEY ("background_svg_pattern_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_hero1" ADD CONSTRAINT "special_communities_blocks_hero1_background_image_asset_id_media_id_fk" FOREIGN KEY ("background_image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_hero1" ADD CONSTRAINT "special_communities_blocks_hero1_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_hero1_locales" ADD CONSTRAINT "special_communities_blocks_hero1_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities_blocks_hero1"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_hero2_links" ADD CONSTRAINT "special_communities_blocks_hero2_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities_blocks_hero2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_hero2_links_locales" ADD CONSTRAINT "special_communities_blocks_hero2_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities_blocks_hero2_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_hero2" ADD CONSTRAINT "special_communities_blocks_hero2_background_svg_pattern_id_media_id_fk" FOREIGN KEY ("background_svg_pattern_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_hero2" ADD CONSTRAINT "special_communities_blocks_hero2_background_image_asset_id_media_id_fk" FOREIGN KEY ("background_image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_hero2" ADD CONSTRAINT "special_communities_blocks_hero2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_hero2_locales" ADD CONSTRAINT "special_communities_blocks_hero2_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities_blocks_hero2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_section_header" ADD CONSTRAINT "special_communities_blocks_section_header_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_section_header_locales" ADD CONSTRAINT "special_communities_blocks_section_header_locales_parent__fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities_blocks_section_header"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_split_content" ADD CONSTRAINT "special_communities_blocks_split_content_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_split_content_locales" ADD CONSTRAINT "special_communities_blocks_split_content_locales_parent_i_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities_blocks_split_content"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_split_image" ADD CONSTRAINT "special_communities_blocks_split_image_image_asset_id_media_id_fk" FOREIGN KEY ("image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_split_image" ADD CONSTRAINT "special_communities_blocks_split_image_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_split_image_locales" ADD CONSTRAINT "special_communities_blocks_split_image_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities_blocks_split_image"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_split_row" ADD CONSTRAINT "special_communities_blocks_split_row_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_split_row_locales" ADD CONSTRAINT "special_communities_blocks_split_row_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities_blocks_split_row"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_text_section" ADD CONSTRAINT "special_communities_blocks_text_section_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_text_section_locales" ADD CONSTRAINT "special_communities_blocks_text_section_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities_blocks_text_section"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_pictures_items" ADD CONSTRAINT "special_communities_blocks_pictures_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_pictures_items" ADD CONSTRAINT "special_communities_blocks_pictures_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities_blocks_pictures"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_pictures_items_locales" ADD CONSTRAINT "special_communities_blocks_pictures_items_locales_parent__fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities_blocks_pictures_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_pictures" ADD CONSTRAINT "special_communities_blocks_pictures_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_pictures_locales" ADD CONSTRAINT "special_communities_blocks_pictures_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities_blocks_pictures"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_carousel1_images" ADD CONSTRAINT "special_communities_blocks_carousel1_images_asset_id_media_id_fk" FOREIGN KEY ("asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_carousel1_images" ADD CONSTRAINT "special_communities_blocks_carousel1_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities_blocks_carousel1"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_carousel1_images_locales" ADD CONSTRAINT "special_communities_blocks_carousel1_images_locales_paren_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities_blocks_carousel1_images"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_carousel1" ADD CONSTRAINT "special_communities_blocks_carousel1_background_svg_pattern_id_media_id_fk" FOREIGN KEY ("background_svg_pattern_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_carousel1" ADD CONSTRAINT "special_communities_blocks_carousel1_background_image_asset_id_media_id_fk" FOREIGN KEY ("background_image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_carousel1" ADD CONSTRAINT "special_communities_blocks_carousel1_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_carousel1_locales" ADD CONSTRAINT "special_communities_blocks_carousel1_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities_blocks_carousel1"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_timeline_row_timelines" ADD CONSTRAINT "special_communities_blocks_timeline_row_timelines_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities_blocks_timeline_row"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_timeline_row_timelines_locales" ADD CONSTRAINT "special_communities_blocks_timeline_row_timelines_locales_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities_blocks_timeline_row_timelines"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_timeline_row" ADD CONSTRAINT "special_communities_blocks_timeline_row_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_timeline_row_locales" ADD CONSTRAINT "special_communities_blocks_timeline_row_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities_blocks_timeline_row"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_faqs_faqs" ADD CONSTRAINT "special_communities_blocks_faqs_faqs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities_blocks_faqs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_faqs_faqs_locales" ADD CONSTRAINT "special_communities_blocks_faqs_faqs_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities_blocks_faqs_faqs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_faqs" ADD CONSTRAINT "special_communities_blocks_faqs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_faqs_locales" ADD CONSTRAINT "special_communities_blocks_faqs_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities_blocks_faqs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_content_feed_kinds" ADD CONSTRAINT "special_communities_blocks_content_feed_kinds_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."special_communities_blocks_content_feed"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_content_feed_filters_regions" ADD CONSTRAINT "special_communities_blocks_content_feed_filters_regions_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."special_communities_blocks_content_feed"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_content_feed" ADD CONSTRAINT "special_communities_blocks_content_feed_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_content_feed_locales" ADD CONSTRAINT "special_communities_blocks_content_feed_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities_blocks_content_feed"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_key_figures_items" ADD CONSTRAINT "special_communities_blocks_key_figures_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities_blocks_key_figures"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_key_figures_items_locales" ADD CONSTRAINT "special_communities_blocks_key_figures_items_locales_pare_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities_blocks_key_figures_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_key_figures" ADD CONSTRAINT "special_communities_blocks_key_figures_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_key_figures_locales" ADD CONSTRAINT "special_communities_blocks_key_figures_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities_blocks_key_figures"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_chart_annotations" ADD CONSTRAINT "special_communities_blocks_chart_annotations_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities_blocks_chart"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_chart" ADD CONSTRAINT "special_communities_blocks_chart_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_chart_locales" ADD CONSTRAINT "special_communities_blocks_chart_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities_blocks_chart"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_data_table" ADD CONSTRAINT "special_communities_blocks_data_table_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_data_table_locales" ADD CONSTRAINT "special_communities_blocks_data_table_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities_blocks_data_table"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_events_calendar" ADD CONSTRAINT "special_communities_blocks_events_calendar_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_events_calendar_locales" ADD CONSTRAINT "special_communities_blocks_events_calendar_locales_parent_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities_blocks_events_calendar"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_people_widget" ADD CONSTRAINT "special_communities_blocks_people_widget_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_people_widget_locales" ADD CONSTRAINT "special_communities_blocks_people_widget_locales_parent_i_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities_blocks_people_widget"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_grid_card" ADD CONSTRAINT "special_communities_blocks_grid_card_image_asset_id_media_id_fk" FOREIGN KEY ("image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_grid_card" ADD CONSTRAINT "special_communities_blocks_grid_card_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_grid_card_locales" ADD CONSTRAINT "special_communities_blocks_grid_card_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities_blocks_grid_card"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_grid_agenda" ADD CONSTRAINT "special_communities_blocks_grid_agenda_agenda_id_agendas_id_fk" FOREIGN KEY ("agenda_id") REFERENCES "public"."agendas"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_grid_agenda" ADD CONSTRAINT "special_communities_blocks_grid_agenda_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_grid_news" ADD CONSTRAINT "special_communities_blocks_grid_news_news_post_id_news_posts_id_fk" FOREIGN KEY ("news_post_id") REFERENCES "public"."news_posts"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_grid_news" ADD CONSTRAINT "special_communities_blocks_grid_news_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_grid_news_locales" ADD CONSTRAINT "special_communities_blocks_grid_news_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities_blocks_grid_news"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_grid_row" ADD CONSTRAINT "special_communities_blocks_grid_row_header_image_asset_id_media_id_fk" FOREIGN KEY ("header_image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_grid_row" ADD CONSTRAINT "special_communities_blocks_grid_row_background_svg_pattern_id_media_id_fk" FOREIGN KEY ("background_svg_pattern_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_grid_row" ADD CONSTRAINT "special_communities_blocks_grid_row_background_image_asset_id_media_id_fk" FOREIGN KEY ("background_image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_grid_row" ADD CONSTRAINT "special_communities_blocks_grid_row_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_grid_row_locales" ADD CONSTRAINT "special_communities_blocks_grid_row_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities_blocks_grid_row"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_region_map" ADD CONSTRAINT "special_communities_blocks_region_map_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_region_map_locales" ADD CONSTRAINT "special_communities_blocks_region_map_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities_blocks_region_map"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_community_carousel" ADD CONSTRAINT "special_communities_blocks_community_carousel_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_community_carousel_locales" ADD CONSTRAINT "special_communities_blocks_community_carousel_locales_par_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities_blocks_community_carousel"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_atlas_embed" ADD CONSTRAINT "special_communities_blocks_atlas_embed_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_atlas_embed_locales" ADD CONSTRAINT "special_communities_blocks_atlas_embed_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities_blocks_atlas_embed"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_cta1_links" ADD CONSTRAINT "special_communities_blocks_cta1_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities_blocks_cta1"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_cta1_links_locales" ADD CONSTRAINT "special_communities_blocks_cta1_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities_blocks_cta1_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_cta1" ADD CONSTRAINT "special_communities_blocks_cta1_background_svg_pattern_id_media_id_fk" FOREIGN KEY ("background_svg_pattern_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_cta1" ADD CONSTRAINT "special_communities_blocks_cta1_background_image_asset_id_media_id_fk" FOREIGN KEY ("background_image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_cta1" ADD CONSTRAINT "special_communities_blocks_cta1_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_cta1_locales" ADD CONSTRAINT "special_communities_blocks_cta1_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities_blocks_cta1"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_submit_story_banner" ADD CONSTRAINT "special_communities_blocks_submit_story_banner_illustration_asset_id_media_id_fk" FOREIGN KEY ("illustration_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_submit_story_banner" ADD CONSTRAINT "special_communities_blocks_submit_story_banner_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_submit_story_banner_locales" ADD CONSTRAINT "special_communities_blocks_submit_story_banner_locales_pa_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities_blocks_submit_story_banner"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_form_newsletter" ADD CONSTRAINT "special_communities_blocks_form_newsletter_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_form_newsletter_locales" ADD CONSTRAINT "special_communities_blocks_form_newsletter_locales_parent_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities_blocks_form_newsletter"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_logo_cloud1_images" ADD CONSTRAINT "special_communities_blocks_logo_cloud1_images_asset_id_media_id_fk" FOREIGN KEY ("asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_logo_cloud1_images" ADD CONSTRAINT "special_communities_blocks_logo_cloud1_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities_blocks_logo_cloud1"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_logo_cloud1_images_locales" ADD CONSTRAINT "special_communities_blocks_logo_cloud1_images_locales_par_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities_blocks_logo_cloud1_images"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_logo_cloud1" ADD CONSTRAINT "special_communities_blocks_logo_cloud1_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_logo_cloud1_locales" ADD CONSTRAINT "special_communities_blocks_logo_cloud1_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities_blocks_logo_cloud1"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_carousel2" ADD CONSTRAINT "special_communities_blocks_carousel2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_carousel2_locales" ADD CONSTRAINT "special_communities_blocks_carousel2_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities_blocks_carousel2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_community_header_2_links" ADD CONSTRAINT "special_communities_blocks_community_header_2_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities_blocks_community_header_2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_community_header_2" ADD CONSTRAINT "special_communities_blocks_community_header_2_image_asset_id_media_id_fk" FOREIGN KEY ("image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_community_header_2" ADD CONSTRAINT "special_communities_blocks_community_header_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_hero1_2_links" ADD CONSTRAINT "special_communities_blocks_hero1_2_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities_blocks_hero1_2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_hero1_2" ADD CONSTRAINT "special_communities_blocks_hero1_2_image_asset_id_media_id_fk" FOREIGN KEY ("image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_hero1_2" ADD CONSTRAINT "special_communities_blocks_hero1_2_background_svg_pattern_id_media_id_fk" FOREIGN KEY ("background_svg_pattern_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_hero1_2" ADD CONSTRAINT "special_communities_blocks_hero1_2_background_image_asset_id_media_id_fk" FOREIGN KEY ("background_image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_hero1_2" ADD CONSTRAINT "special_communities_blocks_hero1_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_hero2_2_links" ADD CONSTRAINT "special_communities_blocks_hero2_2_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities_blocks_hero2_2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_hero2_2" ADD CONSTRAINT "special_communities_blocks_hero2_2_background_svg_pattern_id_media_id_fk" FOREIGN KEY ("background_svg_pattern_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_hero2_2" ADD CONSTRAINT "special_communities_blocks_hero2_2_background_image_asset_id_media_id_fk" FOREIGN KEY ("background_image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_hero2_2" ADD CONSTRAINT "special_communities_blocks_hero2_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_section_header_2" ADD CONSTRAINT "special_communities_blocks_section_header_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_split_content_2" ADD CONSTRAINT "special_communities_blocks_split_content_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_split_image_2" ADD CONSTRAINT "special_communities_blocks_split_image_2_image_asset_id_media_id_fk" FOREIGN KEY ("image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_split_image_2" ADD CONSTRAINT "special_communities_blocks_split_image_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_split_row_2" ADD CONSTRAINT "special_communities_blocks_split_row_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_text_section_2" ADD CONSTRAINT "special_communities_blocks_text_section_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_pictures_2_items" ADD CONSTRAINT "special_communities_blocks_pictures_2_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_pictures_2_items" ADD CONSTRAINT "special_communities_blocks_pictures_2_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities_blocks_pictures_2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_pictures_2" ADD CONSTRAINT "special_communities_blocks_pictures_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_carousel1_2_images" ADD CONSTRAINT "special_communities_blocks_carousel1_2_images_asset_id_media_id_fk" FOREIGN KEY ("asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_carousel1_2_images" ADD CONSTRAINT "special_communities_blocks_carousel1_2_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities_blocks_carousel1_2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_carousel1_2" ADD CONSTRAINT "special_communities_blocks_carousel1_2_background_svg_pattern_id_media_id_fk" FOREIGN KEY ("background_svg_pattern_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_carousel1_2" ADD CONSTRAINT "special_communities_blocks_carousel1_2_background_image_asset_id_media_id_fk" FOREIGN KEY ("background_image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_carousel1_2" ADD CONSTRAINT "special_communities_blocks_carousel1_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_timeline_row_2_timelines" ADD CONSTRAINT "special_communities_blocks_timeline_row_2_timelines_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities_blocks_timeline_row_2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_timeline_row_2" ADD CONSTRAINT "special_communities_blocks_timeline_row_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_faqs_2_faqs" ADD CONSTRAINT "special_communities_blocks_faqs_2_faqs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities_blocks_faqs_2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_faqs_2" ADD CONSTRAINT "special_communities_blocks_faqs_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_content_feed_2_kinds" ADD CONSTRAINT "special_communities_blocks_content_feed_2_kinds_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."special_communities_blocks_content_feed_2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_content_feed_2_filters_regions" ADD CONSTRAINT "special_communities_blocks_content_feed_2_filters_regions_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."special_communities_blocks_content_feed_2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_content_feed_2" ADD CONSTRAINT "special_communities_blocks_content_feed_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_key_figures_2_items" ADD CONSTRAINT "special_communities_blocks_key_figures_2_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities_blocks_key_figures_2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_key_figures_2" ADD CONSTRAINT "special_communities_blocks_key_figures_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_chart_2_annotations" ADD CONSTRAINT "special_communities_blocks_chart_2_annotations_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities_blocks_chart_2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_chart_2" ADD CONSTRAINT "special_communities_blocks_chart_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_data_table_2" ADD CONSTRAINT "special_communities_blocks_data_table_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_events_calendar_2" ADD CONSTRAINT "special_communities_blocks_events_calendar_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_people_widget_2" ADD CONSTRAINT "special_communities_blocks_people_widget_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_grid_card_2" ADD CONSTRAINT "special_communities_blocks_grid_card_2_image_asset_id_media_id_fk" FOREIGN KEY ("image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_grid_card_2" ADD CONSTRAINT "special_communities_blocks_grid_card_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_grid_agenda_2" ADD CONSTRAINT "special_communities_blocks_grid_agenda_2_agenda_id_agendas_id_fk" FOREIGN KEY ("agenda_id") REFERENCES "public"."agendas"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_grid_agenda_2" ADD CONSTRAINT "special_communities_blocks_grid_agenda_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_grid_news_2" ADD CONSTRAINT "special_communities_blocks_grid_news_2_news_post_id_news_posts_id_fk" FOREIGN KEY ("news_post_id") REFERENCES "public"."news_posts"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_grid_news_2" ADD CONSTRAINT "special_communities_blocks_grid_news_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_grid_row_2" ADD CONSTRAINT "special_communities_blocks_grid_row_2_header_image_asset_id_media_id_fk" FOREIGN KEY ("header_image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_grid_row_2" ADD CONSTRAINT "special_communities_blocks_grid_row_2_background_svg_pattern_id_media_id_fk" FOREIGN KEY ("background_svg_pattern_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_grid_row_2" ADD CONSTRAINT "special_communities_blocks_grid_row_2_background_image_asset_id_media_id_fk" FOREIGN KEY ("background_image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_grid_row_2" ADD CONSTRAINT "special_communities_blocks_grid_row_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_region_map_2" ADD CONSTRAINT "special_communities_blocks_region_map_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_community_carousel_2" ADD CONSTRAINT "special_communities_blocks_community_carousel_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_atlas_embed_2" ADD CONSTRAINT "special_communities_blocks_atlas_embed_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_cta1_2_links" ADD CONSTRAINT "special_communities_blocks_cta1_2_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities_blocks_cta1_2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_cta1_2" ADD CONSTRAINT "special_communities_blocks_cta1_2_background_svg_pattern_id_media_id_fk" FOREIGN KEY ("background_svg_pattern_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_cta1_2" ADD CONSTRAINT "special_communities_blocks_cta1_2_background_image_asset_id_media_id_fk" FOREIGN KEY ("background_image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_cta1_2" ADD CONSTRAINT "special_communities_blocks_cta1_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_submit_story_banner_2" ADD CONSTRAINT "special_communities_blocks_submit_story_banner_2_illustration_asset_id_media_id_fk" FOREIGN KEY ("illustration_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_submit_story_banner_2" ADD CONSTRAINT "special_communities_blocks_submit_story_banner_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_form_newsletter_2" ADD CONSTRAINT "special_communities_blocks_form_newsletter_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_logo_cloud1_2_images" ADD CONSTRAINT "special_communities_blocks_logo_cloud1_2_images_asset_id_media_id_fk" FOREIGN KEY ("asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_logo_cloud1_2_images" ADD CONSTRAINT "special_communities_blocks_logo_cloud1_2_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities_blocks_logo_cloud1_2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_logo_cloud1_2" ADD CONSTRAINT "special_communities_blocks_logo_cloud1_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_blocks_carousel2_2" ADD CONSTRAINT "special_communities_blocks_carousel2_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities" ADD CONSTRAINT "special_communities_card_image_asset_id_media_id_fk" FOREIGN KEY ("card_image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "special_communities" ADD CONSTRAINT "special_communities_og_image_asset_id_media_id_fk" FOREIGN KEY ("og_image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "special_communities_locales" ADD CONSTRAINT "special_communities_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."special_communities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_rels" ADD CONSTRAINT "special_communities_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."special_communities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_rels" ADD CONSTRAINT "special_communities_rels_tags_fk" FOREIGN KEY ("tags_id") REFERENCES "public"."tags"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_rels" ADD CONSTRAINT "special_communities_rels_case_studies_fk" FOREIGN KEY ("case_studies_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_rels" ADD CONSTRAINT "special_communities_rels_news_posts_fk" FOREIGN KEY ("news_posts_id") REFERENCES "public"."news_posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_rels" ADD CONSTRAINT "special_communities_rels_events_fk" FOREIGN KEY ("events_id") REFERENCES "public"."events"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_rels" ADD CONSTRAINT "special_communities_rels_lived_experiences_fk" FOREIGN KEY ("lived_experiences_id") REFERENCES "public"."lived_experiences"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_rels" ADD CONSTRAINT "special_communities_rels_research_outputs_fk" FOREIGN KEY ("research_outputs_id") REFERENCES "public"."research_outputs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_rels" ADD CONSTRAINT "special_communities_rels_agendas_fk" FOREIGN KEY ("agendas_id") REFERENCES "public"."agendas"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_rels" ADD CONSTRAINT "special_communities_rels_regional_communities_fk" FOREIGN KEY ("regional_communities_id") REFERENCES "public"."regional_communities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_rels" ADD CONSTRAINT "special_communities_rels_organizations_fk" FOREIGN KEY ("organizations_id") REFERENCES "public"."organizations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "special_communities_rels" ADD CONSTRAINT "special_communities_rels_testimonials_fk" FOREIGN KEY ("testimonials_id") REFERENCES "public"."testimonials"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_community_header_links" ADD CONSTRAINT "_special_communities_v_blocks_community_header_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v_blocks_community_header"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_community_header_links_locales" ADD CONSTRAINT "_special_communities_v_blocks_community_header_links_loca_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v_blocks_community_header_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_community_header" ADD CONSTRAINT "_special_communities_v_blocks_community_header_image_asset_id_media_id_fk" FOREIGN KEY ("image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_community_header" ADD CONSTRAINT "_special_communities_v_blocks_community_header_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_community_header_locales" ADD CONSTRAINT "_special_communities_v_blocks_community_header_locales_pa_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v_blocks_community_header"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_hero1_links" ADD CONSTRAINT "_special_communities_v_blocks_hero1_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v_blocks_hero1"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_hero1_links_locales" ADD CONSTRAINT "_special_communities_v_blocks_hero1_links_locales_parent__fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v_blocks_hero1_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_hero1" ADD CONSTRAINT "_special_communities_v_blocks_hero1_image_asset_id_media_id_fk" FOREIGN KEY ("image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_hero1" ADD CONSTRAINT "_special_communities_v_blocks_hero1_background_svg_pattern_id_media_id_fk" FOREIGN KEY ("background_svg_pattern_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_hero1" ADD CONSTRAINT "_special_communities_v_blocks_hero1_background_image_asset_id_media_id_fk" FOREIGN KEY ("background_image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_hero1" ADD CONSTRAINT "_special_communities_v_blocks_hero1_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_hero1_locales" ADD CONSTRAINT "_special_communities_v_blocks_hero1_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v_blocks_hero1"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_hero2_links" ADD CONSTRAINT "_special_communities_v_blocks_hero2_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v_blocks_hero2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_hero2_links_locales" ADD CONSTRAINT "_special_communities_v_blocks_hero2_links_locales_parent__fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v_blocks_hero2_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_hero2" ADD CONSTRAINT "_special_communities_v_blocks_hero2_background_svg_pattern_id_media_id_fk" FOREIGN KEY ("background_svg_pattern_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_hero2" ADD CONSTRAINT "_special_communities_v_blocks_hero2_background_image_asset_id_media_id_fk" FOREIGN KEY ("background_image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_hero2" ADD CONSTRAINT "_special_communities_v_blocks_hero2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_hero2_locales" ADD CONSTRAINT "_special_communities_v_blocks_hero2_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v_blocks_hero2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_section_header" ADD CONSTRAINT "_special_communities_v_blocks_section_header_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_section_header_locales" ADD CONSTRAINT "_special_communities_v_blocks_section_header_locales_pare_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v_blocks_section_header"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_split_content" ADD CONSTRAINT "_special_communities_v_blocks_split_content_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_split_content_locales" ADD CONSTRAINT "_special_communities_v_blocks_split_content_locales_paren_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v_blocks_split_content"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_split_image" ADD CONSTRAINT "_special_communities_v_blocks_split_image_image_asset_id_media_id_fk" FOREIGN KEY ("image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_split_image" ADD CONSTRAINT "_special_communities_v_blocks_split_image_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_split_image_locales" ADD CONSTRAINT "_special_communities_v_blocks_split_image_locales_parent__fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v_blocks_split_image"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_split_row" ADD CONSTRAINT "_special_communities_v_blocks_split_row_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_split_row_locales" ADD CONSTRAINT "_special_communities_v_blocks_split_row_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v_blocks_split_row"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_text_section" ADD CONSTRAINT "_special_communities_v_blocks_text_section_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_text_section_locales" ADD CONSTRAINT "_special_communities_v_blocks_text_section_locales_parent_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v_blocks_text_section"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_pictures_items" ADD CONSTRAINT "_special_communities_v_blocks_pictures_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_pictures_items" ADD CONSTRAINT "_special_communities_v_blocks_pictures_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v_blocks_pictures"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_pictures_items_locales" ADD CONSTRAINT "_special_communities_v_blocks_pictures_items_locales_pare_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v_blocks_pictures_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_pictures" ADD CONSTRAINT "_special_communities_v_blocks_pictures_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_pictures_locales" ADD CONSTRAINT "_special_communities_v_blocks_pictures_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v_blocks_pictures"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_carousel1_images" ADD CONSTRAINT "_special_communities_v_blocks_carousel1_images_asset_id_media_id_fk" FOREIGN KEY ("asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_carousel1_images" ADD CONSTRAINT "_special_communities_v_blocks_carousel1_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v_blocks_carousel1"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_carousel1_images_locales" ADD CONSTRAINT "_special_communities_v_blocks_carousel1_images_locales_pa_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v_blocks_carousel1_images"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_carousel1" ADD CONSTRAINT "_special_communities_v_blocks_carousel1_background_svg_pattern_id_media_id_fk" FOREIGN KEY ("background_svg_pattern_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_carousel1" ADD CONSTRAINT "_special_communities_v_blocks_carousel1_background_image_asset_id_media_id_fk" FOREIGN KEY ("background_image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_carousel1" ADD CONSTRAINT "_special_communities_v_blocks_carousel1_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_carousel1_locales" ADD CONSTRAINT "_special_communities_v_blocks_carousel1_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v_blocks_carousel1"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_timeline_row_timelines" ADD CONSTRAINT "_special_communities_v_blocks_timeline_row_timelines_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v_blocks_timeline_row"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_timeline_row_timelines_locales" ADD CONSTRAINT "_special_communities_v_blocks_timeline_row_timelines_loca_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v_blocks_timeline_row_timelines"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_timeline_row" ADD CONSTRAINT "_special_communities_v_blocks_timeline_row_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_timeline_row_locales" ADD CONSTRAINT "_special_communities_v_blocks_timeline_row_locales_parent_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v_blocks_timeline_row"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_faqs_faqs" ADD CONSTRAINT "_special_communities_v_blocks_faqs_faqs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v_blocks_faqs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_faqs_faqs_locales" ADD CONSTRAINT "_special_communities_v_blocks_faqs_faqs_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v_blocks_faqs_faqs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_faqs" ADD CONSTRAINT "_special_communities_v_blocks_faqs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_faqs_locales" ADD CONSTRAINT "_special_communities_v_blocks_faqs_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v_blocks_faqs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_content_feed_kinds" ADD CONSTRAINT "_special_communities_v_blocks_content_feed_kinds_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_special_communities_v_blocks_content_feed"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_content_feed_filters_regions" ADD CONSTRAINT "_special_communities_v_blocks_content_feed_filters_regions_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_special_communities_v_blocks_content_feed"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_content_feed" ADD CONSTRAINT "_special_communities_v_blocks_content_feed_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_content_feed_locales" ADD CONSTRAINT "_special_communities_v_blocks_content_feed_locales_parent_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v_blocks_content_feed"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_key_figures_items" ADD CONSTRAINT "_special_communities_v_blocks_key_figures_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v_blocks_key_figures"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_key_figures_items_locales" ADD CONSTRAINT "_special_communities_v_blocks_key_figures_items_locales_p_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v_blocks_key_figures_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_key_figures" ADD CONSTRAINT "_special_communities_v_blocks_key_figures_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_key_figures_locales" ADD CONSTRAINT "_special_communities_v_blocks_key_figures_locales_parent__fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v_blocks_key_figures"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_chart_annotations" ADD CONSTRAINT "_special_communities_v_blocks_chart_annotations_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v_blocks_chart"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_chart" ADD CONSTRAINT "_special_communities_v_blocks_chart_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_chart_locales" ADD CONSTRAINT "_special_communities_v_blocks_chart_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v_blocks_chart"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_data_table" ADD CONSTRAINT "_special_communities_v_blocks_data_table_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_data_table_locales" ADD CONSTRAINT "_special_communities_v_blocks_data_table_locales_parent_i_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v_blocks_data_table"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_events_calendar" ADD CONSTRAINT "_special_communities_v_blocks_events_calendar_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_events_calendar_locales" ADD CONSTRAINT "_special_communities_v_blocks_events_calendar_locales_par_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v_blocks_events_calendar"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_people_widget" ADD CONSTRAINT "_special_communities_v_blocks_people_widget_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_people_widget_locales" ADD CONSTRAINT "_special_communities_v_blocks_people_widget_locales_paren_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v_blocks_people_widget"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_grid_card" ADD CONSTRAINT "_special_communities_v_blocks_grid_card_image_asset_id_media_id_fk" FOREIGN KEY ("image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_grid_card" ADD CONSTRAINT "_special_communities_v_blocks_grid_card_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_grid_card_locales" ADD CONSTRAINT "_special_communities_v_blocks_grid_card_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v_blocks_grid_card"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_grid_agenda" ADD CONSTRAINT "_special_communities_v_blocks_grid_agenda_agenda_id_agendas_id_fk" FOREIGN KEY ("agenda_id") REFERENCES "public"."agendas"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_grid_agenda" ADD CONSTRAINT "_special_communities_v_blocks_grid_agenda_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_grid_news" ADD CONSTRAINT "_special_communities_v_blocks_grid_news_news_post_id_news_posts_id_fk" FOREIGN KEY ("news_post_id") REFERENCES "public"."news_posts"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_grid_news" ADD CONSTRAINT "_special_communities_v_blocks_grid_news_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_grid_news_locales" ADD CONSTRAINT "_special_communities_v_blocks_grid_news_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v_blocks_grid_news"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_grid_row" ADD CONSTRAINT "_special_communities_v_blocks_grid_row_header_image_asset_id_media_id_fk" FOREIGN KEY ("header_image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_grid_row" ADD CONSTRAINT "_special_communities_v_blocks_grid_row_background_svg_pattern_id_media_id_fk" FOREIGN KEY ("background_svg_pattern_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_grid_row" ADD CONSTRAINT "_special_communities_v_blocks_grid_row_background_image_asset_id_media_id_fk" FOREIGN KEY ("background_image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_grid_row" ADD CONSTRAINT "_special_communities_v_blocks_grid_row_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_grid_row_locales" ADD CONSTRAINT "_special_communities_v_blocks_grid_row_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v_blocks_grid_row"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_region_map" ADD CONSTRAINT "_special_communities_v_blocks_region_map_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_region_map_locales" ADD CONSTRAINT "_special_communities_v_blocks_region_map_locales_parent_i_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v_blocks_region_map"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_community_carousel" ADD CONSTRAINT "_special_communities_v_blocks_community_carousel_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_community_carousel_locales" ADD CONSTRAINT "_special_communities_v_blocks_community_carousel_locales__fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v_blocks_community_carousel"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_atlas_embed" ADD CONSTRAINT "_special_communities_v_blocks_atlas_embed_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_atlas_embed_locales" ADD CONSTRAINT "_special_communities_v_blocks_atlas_embed_locales_parent__fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v_blocks_atlas_embed"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_cta1_links" ADD CONSTRAINT "_special_communities_v_blocks_cta1_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v_blocks_cta1"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_cta1_links_locales" ADD CONSTRAINT "_special_communities_v_blocks_cta1_links_locales_parent_i_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v_blocks_cta1_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_cta1" ADD CONSTRAINT "_special_communities_v_blocks_cta1_background_svg_pattern_id_media_id_fk" FOREIGN KEY ("background_svg_pattern_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_cta1" ADD CONSTRAINT "_special_communities_v_blocks_cta1_background_image_asset_id_media_id_fk" FOREIGN KEY ("background_image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_cta1" ADD CONSTRAINT "_special_communities_v_blocks_cta1_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_cta1_locales" ADD CONSTRAINT "_special_communities_v_blocks_cta1_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v_blocks_cta1"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_submit_story_banner" ADD CONSTRAINT "_special_communities_v_blocks_submit_story_banner_illustration_asset_id_media_id_fk" FOREIGN KEY ("illustration_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_submit_story_banner" ADD CONSTRAINT "_special_communities_v_blocks_submit_story_banner_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_submit_story_banner_locales" ADD CONSTRAINT "_special_communities_v_blocks_submit_story_banner_locales_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v_blocks_submit_story_banner"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_form_newsletter" ADD CONSTRAINT "_special_communities_v_blocks_form_newsletter_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_form_newsletter_locales" ADD CONSTRAINT "_special_communities_v_blocks_form_newsletter_locales_par_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v_blocks_form_newsletter"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_logo_cloud1_images" ADD CONSTRAINT "_special_communities_v_blocks_logo_cloud1_images_asset_id_media_id_fk" FOREIGN KEY ("asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_logo_cloud1_images" ADD CONSTRAINT "_special_communities_v_blocks_logo_cloud1_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v_blocks_logo_cloud1"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_logo_cloud1_images_locales" ADD CONSTRAINT "_special_communities_v_blocks_logo_cloud1_images_locales__fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v_blocks_logo_cloud1_images"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_logo_cloud1" ADD CONSTRAINT "_special_communities_v_blocks_logo_cloud1_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_logo_cloud1_locales" ADD CONSTRAINT "_special_communities_v_blocks_logo_cloud1_locales_parent__fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v_blocks_logo_cloud1"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_carousel2" ADD CONSTRAINT "_special_communities_v_blocks_carousel2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_carousel2_locales" ADD CONSTRAINT "_special_communities_v_blocks_carousel2_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v_blocks_carousel2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_community_header_2_links" ADD CONSTRAINT "_special_communities_v_blocks_community_header_2_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v_blocks_community_header_2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_community_header_2" ADD CONSTRAINT "_special_communities_v_blocks_community_header_2_image_asset_id_media_id_fk" FOREIGN KEY ("image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_community_header_2" ADD CONSTRAINT "_special_communities_v_blocks_community_header_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_hero1_2_links" ADD CONSTRAINT "_special_communities_v_blocks_hero1_2_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v_blocks_hero1_2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_hero1_2" ADD CONSTRAINT "_special_communities_v_blocks_hero1_2_image_asset_id_media_id_fk" FOREIGN KEY ("image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_hero1_2" ADD CONSTRAINT "_special_communities_v_blocks_hero1_2_background_svg_pattern_id_media_id_fk" FOREIGN KEY ("background_svg_pattern_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_hero1_2" ADD CONSTRAINT "_special_communities_v_blocks_hero1_2_background_image_asset_id_media_id_fk" FOREIGN KEY ("background_image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_hero1_2" ADD CONSTRAINT "_special_communities_v_blocks_hero1_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_hero2_2_links" ADD CONSTRAINT "_special_communities_v_blocks_hero2_2_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v_blocks_hero2_2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_hero2_2" ADD CONSTRAINT "_special_communities_v_blocks_hero2_2_background_svg_pattern_id_media_id_fk" FOREIGN KEY ("background_svg_pattern_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_hero2_2" ADD CONSTRAINT "_special_communities_v_blocks_hero2_2_background_image_asset_id_media_id_fk" FOREIGN KEY ("background_image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_hero2_2" ADD CONSTRAINT "_special_communities_v_blocks_hero2_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_section_header_2" ADD CONSTRAINT "_special_communities_v_blocks_section_header_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_split_content_2" ADD CONSTRAINT "_special_communities_v_blocks_split_content_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_split_image_2" ADD CONSTRAINT "_special_communities_v_blocks_split_image_2_image_asset_id_media_id_fk" FOREIGN KEY ("image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_split_image_2" ADD CONSTRAINT "_special_communities_v_blocks_split_image_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_split_row_2" ADD CONSTRAINT "_special_communities_v_blocks_split_row_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_text_section_2" ADD CONSTRAINT "_special_communities_v_blocks_text_section_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_pictures_2_items" ADD CONSTRAINT "_special_communities_v_blocks_pictures_2_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_pictures_2_items" ADD CONSTRAINT "_special_communities_v_blocks_pictures_2_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v_blocks_pictures_2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_pictures_2" ADD CONSTRAINT "_special_communities_v_blocks_pictures_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_carousel1_2_images" ADD CONSTRAINT "_special_communities_v_blocks_carousel1_2_images_asset_id_media_id_fk" FOREIGN KEY ("asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_carousel1_2_images" ADD CONSTRAINT "_special_communities_v_blocks_carousel1_2_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v_blocks_carousel1_2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_carousel1_2" ADD CONSTRAINT "_special_communities_v_blocks_carousel1_2_background_svg_pattern_id_media_id_fk" FOREIGN KEY ("background_svg_pattern_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_carousel1_2" ADD CONSTRAINT "_special_communities_v_blocks_carousel1_2_background_image_asset_id_media_id_fk" FOREIGN KEY ("background_image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_carousel1_2" ADD CONSTRAINT "_special_communities_v_blocks_carousel1_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_timeline_row_2_timelines" ADD CONSTRAINT "_special_communities_v_blocks_timeline_row_2_timelines_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v_blocks_timeline_row_2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_timeline_row_2" ADD CONSTRAINT "_special_communities_v_blocks_timeline_row_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_faqs_2_faqs" ADD CONSTRAINT "_special_communities_v_blocks_faqs_2_faqs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v_blocks_faqs_2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_faqs_2" ADD CONSTRAINT "_special_communities_v_blocks_faqs_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_content_feed_2_kinds" ADD CONSTRAINT "_special_communities_v_blocks_content_feed_2_kinds_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_special_communities_v_blocks_content_feed_2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_content_feed_2_filters_regions" ADD CONSTRAINT "_special_communities_v_blocks_content_feed_2_filters_regions_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_special_communities_v_blocks_content_feed_2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_content_feed_2" ADD CONSTRAINT "_special_communities_v_blocks_content_feed_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_key_figures_2_items" ADD CONSTRAINT "_special_communities_v_blocks_key_figures_2_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v_blocks_key_figures_2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_key_figures_2" ADD CONSTRAINT "_special_communities_v_blocks_key_figures_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_chart_2_annotations" ADD CONSTRAINT "_special_communities_v_blocks_chart_2_annotations_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v_blocks_chart_2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_chart_2" ADD CONSTRAINT "_special_communities_v_blocks_chart_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_data_table_2" ADD CONSTRAINT "_special_communities_v_blocks_data_table_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_events_calendar_2" ADD CONSTRAINT "_special_communities_v_blocks_events_calendar_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_people_widget_2" ADD CONSTRAINT "_special_communities_v_blocks_people_widget_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_grid_card_2" ADD CONSTRAINT "_special_communities_v_blocks_grid_card_2_image_asset_id_media_id_fk" FOREIGN KEY ("image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_grid_card_2" ADD CONSTRAINT "_special_communities_v_blocks_grid_card_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_grid_agenda_2" ADD CONSTRAINT "_special_communities_v_blocks_grid_agenda_2_agenda_id_agendas_id_fk" FOREIGN KEY ("agenda_id") REFERENCES "public"."agendas"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_grid_agenda_2" ADD CONSTRAINT "_special_communities_v_blocks_grid_agenda_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_grid_news_2" ADD CONSTRAINT "_special_communities_v_blocks_grid_news_2_news_post_id_news_posts_id_fk" FOREIGN KEY ("news_post_id") REFERENCES "public"."news_posts"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_grid_news_2" ADD CONSTRAINT "_special_communities_v_blocks_grid_news_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_grid_row_2" ADD CONSTRAINT "_special_communities_v_blocks_grid_row_2_header_image_asset_id_media_id_fk" FOREIGN KEY ("header_image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_grid_row_2" ADD CONSTRAINT "_special_communities_v_blocks_grid_row_2_background_svg_pattern_id_media_id_fk" FOREIGN KEY ("background_svg_pattern_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_grid_row_2" ADD CONSTRAINT "_special_communities_v_blocks_grid_row_2_background_image_asset_id_media_id_fk" FOREIGN KEY ("background_image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_grid_row_2" ADD CONSTRAINT "_special_communities_v_blocks_grid_row_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_region_map_2" ADD CONSTRAINT "_special_communities_v_blocks_region_map_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_community_carousel_2" ADD CONSTRAINT "_special_communities_v_blocks_community_carousel_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_atlas_embed_2" ADD CONSTRAINT "_special_communities_v_blocks_atlas_embed_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_cta1_2_links" ADD CONSTRAINT "_special_communities_v_blocks_cta1_2_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v_blocks_cta1_2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_cta1_2" ADD CONSTRAINT "_special_communities_v_blocks_cta1_2_background_svg_pattern_id_media_id_fk" FOREIGN KEY ("background_svg_pattern_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_cta1_2" ADD CONSTRAINT "_special_communities_v_blocks_cta1_2_background_image_asset_id_media_id_fk" FOREIGN KEY ("background_image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_cta1_2" ADD CONSTRAINT "_special_communities_v_blocks_cta1_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_submit_story_banner_2" ADD CONSTRAINT "_special_communities_v_blocks_submit_story_banner_2_illustration_asset_id_media_id_fk" FOREIGN KEY ("illustration_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_submit_story_banner_2" ADD CONSTRAINT "_special_communities_v_blocks_submit_story_banner_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_form_newsletter_2" ADD CONSTRAINT "_special_communities_v_blocks_form_newsletter_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_logo_cloud1_2_images" ADD CONSTRAINT "_special_communities_v_blocks_logo_cloud1_2_images_asset_id_media_id_fk" FOREIGN KEY ("asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_logo_cloud1_2_images" ADD CONSTRAINT "_special_communities_v_blocks_logo_cloud1_2_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v_blocks_logo_cloud1_2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_logo_cloud1_2" ADD CONSTRAINT "_special_communities_v_blocks_logo_cloud1_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_blocks_carousel2_2" ADD CONSTRAINT "_special_communities_v_blocks_carousel2_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v" ADD CONSTRAINT "_special_communities_v_parent_id_special_communities_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."special_communities"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_special_communities_v" ADD CONSTRAINT "_special_communities_v_version_card_image_asset_id_media_id_fk" FOREIGN KEY ("version_card_image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_special_communities_v" ADD CONSTRAINT "_special_communities_v_version_og_image_asset_id_media_id_fk" FOREIGN KEY ("version_og_image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_special_communities_v_locales" ADD CONSTRAINT "_special_communities_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_special_communities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_rels" ADD CONSTRAINT "_special_communities_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_special_communities_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_rels" ADD CONSTRAINT "_special_communities_v_rels_tags_fk" FOREIGN KEY ("tags_id") REFERENCES "public"."tags"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_rels" ADD CONSTRAINT "_special_communities_v_rels_case_studies_fk" FOREIGN KEY ("case_studies_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_rels" ADD CONSTRAINT "_special_communities_v_rels_news_posts_fk" FOREIGN KEY ("news_posts_id") REFERENCES "public"."news_posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_rels" ADD CONSTRAINT "_special_communities_v_rels_events_fk" FOREIGN KEY ("events_id") REFERENCES "public"."events"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_rels" ADD CONSTRAINT "_special_communities_v_rels_lived_experiences_fk" FOREIGN KEY ("lived_experiences_id") REFERENCES "public"."lived_experiences"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_rels" ADD CONSTRAINT "_special_communities_v_rels_research_outputs_fk" FOREIGN KEY ("research_outputs_id") REFERENCES "public"."research_outputs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_rels" ADD CONSTRAINT "_special_communities_v_rels_agendas_fk" FOREIGN KEY ("agendas_id") REFERENCES "public"."agendas"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_rels" ADD CONSTRAINT "_special_communities_v_rels_regional_communities_fk" FOREIGN KEY ("regional_communities_id") REFERENCES "public"."regional_communities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_rels" ADD CONSTRAINT "_special_communities_v_rels_organizations_fk" FOREIGN KEY ("organizations_id") REFERENCES "public"."organizations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_special_communities_v_rels" ADD CONSTRAINT "_special_communities_v_rels_testimonials_fk" FOREIGN KEY ("testimonials_id") REFERENCES "public"."testimonials"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_text_section" ADD CONSTRAINT "homepage_blocks_text_section_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_text_section_locales" ADD CONSTRAINT "homepage_blocks_text_section_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_blocks_text_section"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_pictures_items" ADD CONSTRAINT "homepage_blocks_pictures_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "homepage_blocks_pictures_items" ADD CONSTRAINT "homepage_blocks_pictures_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_blocks_pictures"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_pictures_items_locales" ADD CONSTRAINT "homepage_blocks_pictures_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_blocks_pictures_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_pictures" ADD CONSTRAINT "homepage_blocks_pictures_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_pictures_locales" ADD CONSTRAINT "homepage_blocks_pictures_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_blocks_pictures"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_key_figures_items" ADD CONSTRAINT "homepage_blocks_key_figures_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_blocks_key_figures"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_key_figures_items_locales" ADD CONSTRAINT "homepage_blocks_key_figures_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_blocks_key_figures_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_key_figures" ADD CONSTRAINT "homepage_blocks_key_figures_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_key_figures_locales" ADD CONSTRAINT "homepage_blocks_key_figures_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_blocks_key_figures"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_chart_annotations" ADD CONSTRAINT "homepage_blocks_chart_annotations_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_blocks_chart"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_chart" ADD CONSTRAINT "homepage_blocks_chart_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_chart_locales" ADD CONSTRAINT "homepage_blocks_chart_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_blocks_chart"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_data_table" ADD CONSTRAINT "homepage_blocks_data_table_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_data_table_locales" ADD CONSTRAINT "homepage_blocks_data_table_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_blocks_data_table"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_text_section_2" ADD CONSTRAINT "homepage_blocks_text_section_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_pictures_2_items" ADD CONSTRAINT "homepage_blocks_pictures_2_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "homepage_blocks_pictures_2_items" ADD CONSTRAINT "homepage_blocks_pictures_2_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_blocks_pictures_2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_pictures_2" ADD CONSTRAINT "homepage_blocks_pictures_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_key_figures_2_items" ADD CONSTRAINT "homepage_blocks_key_figures_2_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_blocks_key_figures_2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_key_figures_2" ADD CONSTRAINT "homepage_blocks_key_figures_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_chart_2_annotations" ADD CONSTRAINT "homepage_blocks_chart_2_annotations_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_blocks_chart_2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_chart_2" ADD CONSTRAINT "homepage_blocks_chart_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_blocks_data_table_2" ADD CONSTRAINT "homepage_blocks_data_table_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_blocks_text_section" ADD CONSTRAINT "_homepage_v_blocks_text_section_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_homepage_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_blocks_text_section_locales" ADD CONSTRAINT "_homepage_v_blocks_text_section_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_homepage_v_blocks_text_section"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_blocks_pictures_items" ADD CONSTRAINT "_homepage_v_blocks_pictures_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_homepage_v_blocks_pictures_items" ADD CONSTRAINT "_homepage_v_blocks_pictures_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_homepage_v_blocks_pictures"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_blocks_pictures_items_locales" ADD CONSTRAINT "_homepage_v_blocks_pictures_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_homepage_v_blocks_pictures_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_blocks_pictures" ADD CONSTRAINT "_homepage_v_blocks_pictures_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_homepage_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_blocks_pictures_locales" ADD CONSTRAINT "_homepage_v_blocks_pictures_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_homepage_v_blocks_pictures"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_blocks_key_figures_items" ADD CONSTRAINT "_homepage_v_blocks_key_figures_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_homepage_v_blocks_key_figures"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_blocks_key_figures_items_locales" ADD CONSTRAINT "_homepage_v_blocks_key_figures_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_homepage_v_blocks_key_figures_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_blocks_key_figures" ADD CONSTRAINT "_homepage_v_blocks_key_figures_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_homepage_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_blocks_key_figures_locales" ADD CONSTRAINT "_homepage_v_blocks_key_figures_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_homepage_v_blocks_key_figures"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_blocks_chart_annotations" ADD CONSTRAINT "_homepage_v_blocks_chart_annotations_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_homepage_v_blocks_chart"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_blocks_chart" ADD CONSTRAINT "_homepage_v_blocks_chart_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_homepage_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_blocks_chart_locales" ADD CONSTRAINT "_homepage_v_blocks_chart_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_homepage_v_blocks_chart"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_blocks_data_table" ADD CONSTRAINT "_homepage_v_blocks_data_table_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_homepage_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_blocks_data_table_locales" ADD CONSTRAINT "_homepage_v_blocks_data_table_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_homepage_v_blocks_data_table"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_blocks_text_section_2" ADD CONSTRAINT "_homepage_v_blocks_text_section_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_homepage_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_blocks_pictures_2_items" ADD CONSTRAINT "_homepage_v_blocks_pictures_2_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_homepage_v_blocks_pictures_2_items" ADD CONSTRAINT "_homepage_v_blocks_pictures_2_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_homepage_v_blocks_pictures_2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_blocks_pictures_2" ADD CONSTRAINT "_homepage_v_blocks_pictures_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_homepage_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_blocks_key_figures_2_items" ADD CONSTRAINT "_homepage_v_blocks_key_figures_2_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_homepage_v_blocks_key_figures_2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_blocks_key_figures_2" ADD CONSTRAINT "_homepage_v_blocks_key_figures_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_homepage_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_blocks_chart_2_annotations" ADD CONSTRAINT "_homepage_v_blocks_chart_2_annotations_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_homepage_v_blocks_chart_2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_blocks_chart_2" ADD CONSTRAINT "_homepage_v_blocks_chart_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_homepage_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_v_blocks_data_table_2" ADD CONSTRAINT "_homepage_v_blocks_data_table_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_homepage_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_blocks_text_section_order_idx" ON "pages_blocks_text_section" USING btree ("_order");
  CREATE INDEX "pages_blocks_text_section_parent_id_idx" ON "pages_blocks_text_section" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_text_section_path_idx" ON "pages_blocks_text_section" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_text_section_locales_locale_parent_id_unique" ON "pages_blocks_text_section_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_pictures_items_order_idx" ON "pages_blocks_pictures_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_pictures_items_parent_id_idx" ON "pages_blocks_pictures_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_pictures_items_image_idx" ON "pages_blocks_pictures_items" USING btree ("image_id");
  CREATE UNIQUE INDEX "pages_blocks_pictures_items_locales_locale_parent_id_unique" ON "pages_blocks_pictures_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_pictures_order_idx" ON "pages_blocks_pictures" USING btree ("_order");
  CREATE INDEX "pages_blocks_pictures_parent_id_idx" ON "pages_blocks_pictures" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_pictures_path_idx" ON "pages_blocks_pictures" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_pictures_locales_locale_parent_id_unique" ON "pages_blocks_pictures_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_key_figures_items_order_idx" ON "pages_blocks_key_figures_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_key_figures_items_parent_id_idx" ON "pages_blocks_key_figures_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_key_figures_items_locales_locale_parent_id_uniq" ON "pages_blocks_key_figures_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_key_figures_order_idx" ON "pages_blocks_key_figures" USING btree ("_order");
  CREATE INDEX "pages_blocks_key_figures_parent_id_idx" ON "pages_blocks_key_figures" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_key_figures_path_idx" ON "pages_blocks_key_figures" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_key_figures_locales_locale_parent_id_unique" ON "pages_blocks_key_figures_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_chart_annotations_order_idx" ON "pages_blocks_chart_annotations" USING btree ("_order");
  CREATE INDEX "pages_blocks_chart_annotations_parent_id_idx" ON "pages_blocks_chart_annotations" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_chart_order_idx" ON "pages_blocks_chart" USING btree ("_order");
  CREATE INDEX "pages_blocks_chart_parent_id_idx" ON "pages_blocks_chart" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_chart_path_idx" ON "pages_blocks_chart" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_chart_locales_locale_parent_id_unique" ON "pages_blocks_chart_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_data_table_order_idx" ON "pages_blocks_data_table" USING btree ("_order");
  CREATE INDEX "pages_blocks_data_table_parent_id_idx" ON "pages_blocks_data_table" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_data_table_path_idx" ON "pages_blocks_data_table" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_data_table_locales_locale_parent_id_unique" ON "pages_blocks_data_table_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_text_section_2_order_idx" ON "pages_blocks_text_section_2" USING btree ("_order");
  CREATE INDEX "pages_blocks_text_section_2_parent_id_idx" ON "pages_blocks_text_section_2" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_text_section_2_path_idx" ON "pages_blocks_text_section_2" USING btree ("_path");
  CREATE INDEX "pages_blocks_text_section_2_locale_idx" ON "pages_blocks_text_section_2" USING btree ("_locale");
  CREATE INDEX "pages_blocks_pictures_2_items_order_idx" ON "pages_blocks_pictures_2_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_pictures_2_items_parent_id_idx" ON "pages_blocks_pictures_2_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_pictures_2_items_locale_idx" ON "pages_blocks_pictures_2_items" USING btree ("_locale");
  CREATE INDEX "pages_blocks_pictures_2_items_image_idx" ON "pages_blocks_pictures_2_items" USING btree ("image_id");
  CREATE INDEX "pages_blocks_pictures_2_order_idx" ON "pages_blocks_pictures_2" USING btree ("_order");
  CREATE INDEX "pages_blocks_pictures_2_parent_id_idx" ON "pages_blocks_pictures_2" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_pictures_2_path_idx" ON "pages_blocks_pictures_2" USING btree ("_path");
  CREATE INDEX "pages_blocks_pictures_2_locale_idx" ON "pages_blocks_pictures_2" USING btree ("_locale");
  CREATE INDEX "pages_blocks_key_figures_2_items_order_idx" ON "pages_blocks_key_figures_2_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_key_figures_2_items_parent_id_idx" ON "pages_blocks_key_figures_2_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_key_figures_2_items_locale_idx" ON "pages_blocks_key_figures_2_items" USING btree ("_locale");
  CREATE INDEX "pages_blocks_key_figures_2_order_idx" ON "pages_blocks_key_figures_2" USING btree ("_order");
  CREATE INDEX "pages_blocks_key_figures_2_parent_id_idx" ON "pages_blocks_key_figures_2" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_key_figures_2_path_idx" ON "pages_blocks_key_figures_2" USING btree ("_path");
  CREATE INDEX "pages_blocks_key_figures_2_locale_idx" ON "pages_blocks_key_figures_2" USING btree ("_locale");
  CREATE INDEX "pages_blocks_chart_2_annotations_order_idx" ON "pages_blocks_chart_2_annotations" USING btree ("_order");
  CREATE INDEX "pages_blocks_chart_2_annotations_parent_id_idx" ON "pages_blocks_chart_2_annotations" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_chart_2_annotations_locale_idx" ON "pages_blocks_chart_2_annotations" USING btree ("_locale");
  CREATE INDEX "pages_blocks_chart_2_order_idx" ON "pages_blocks_chart_2" USING btree ("_order");
  CREATE INDEX "pages_blocks_chart_2_parent_id_idx" ON "pages_blocks_chart_2" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_chart_2_path_idx" ON "pages_blocks_chart_2" USING btree ("_path");
  CREATE INDEX "pages_blocks_chart_2_locale_idx" ON "pages_blocks_chart_2" USING btree ("_locale");
  CREATE INDEX "pages_blocks_data_table_2_order_idx" ON "pages_blocks_data_table_2" USING btree ("_order");
  CREATE INDEX "pages_blocks_data_table_2_parent_id_idx" ON "pages_blocks_data_table_2" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_data_table_2_path_idx" ON "pages_blocks_data_table_2" USING btree ("_path");
  CREATE INDEX "pages_blocks_data_table_2_locale_idx" ON "pages_blocks_data_table_2" USING btree ("_locale");
  CREATE INDEX "_pages_v_blocks_text_section_order_idx" ON "_pages_v_blocks_text_section" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_text_section_parent_id_idx" ON "_pages_v_blocks_text_section" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_text_section_path_idx" ON "_pages_v_blocks_text_section" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_text_section_locales_locale_parent_id_unique" ON "_pages_v_blocks_text_section_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_pictures_items_order_idx" ON "_pages_v_blocks_pictures_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_pictures_items_parent_id_idx" ON "_pages_v_blocks_pictures_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_pictures_items_image_idx" ON "_pages_v_blocks_pictures_items" USING btree ("image_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_pictures_items_locales_locale_parent_id_uniq" ON "_pages_v_blocks_pictures_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_pictures_order_idx" ON "_pages_v_blocks_pictures" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_pictures_parent_id_idx" ON "_pages_v_blocks_pictures" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_pictures_path_idx" ON "_pages_v_blocks_pictures" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_pictures_locales_locale_parent_id_unique" ON "_pages_v_blocks_pictures_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_key_figures_items_order_idx" ON "_pages_v_blocks_key_figures_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_key_figures_items_parent_id_idx" ON "_pages_v_blocks_key_figures_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_key_figures_items_locales_locale_parent_id_u" ON "_pages_v_blocks_key_figures_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_key_figures_order_idx" ON "_pages_v_blocks_key_figures" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_key_figures_parent_id_idx" ON "_pages_v_blocks_key_figures" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_key_figures_path_idx" ON "_pages_v_blocks_key_figures" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_key_figures_locales_locale_parent_id_unique" ON "_pages_v_blocks_key_figures_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_chart_annotations_order_idx" ON "_pages_v_blocks_chart_annotations" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_chart_annotations_parent_id_idx" ON "_pages_v_blocks_chart_annotations" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_chart_order_idx" ON "_pages_v_blocks_chart" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_chart_parent_id_idx" ON "_pages_v_blocks_chart" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_chart_path_idx" ON "_pages_v_blocks_chart" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_chart_locales_locale_parent_id_unique" ON "_pages_v_blocks_chart_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_data_table_order_idx" ON "_pages_v_blocks_data_table" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_data_table_parent_id_idx" ON "_pages_v_blocks_data_table" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_data_table_path_idx" ON "_pages_v_blocks_data_table" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_data_table_locales_locale_parent_id_unique" ON "_pages_v_blocks_data_table_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_text_section_2_order_idx" ON "_pages_v_blocks_text_section_2" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_text_section_2_parent_id_idx" ON "_pages_v_blocks_text_section_2" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_text_section_2_path_idx" ON "_pages_v_blocks_text_section_2" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_text_section_2_locale_idx" ON "_pages_v_blocks_text_section_2" USING btree ("_locale");
  CREATE INDEX "_pages_v_blocks_pictures_2_items_order_idx" ON "_pages_v_blocks_pictures_2_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_pictures_2_items_parent_id_idx" ON "_pages_v_blocks_pictures_2_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_pictures_2_items_locale_idx" ON "_pages_v_blocks_pictures_2_items" USING btree ("_locale");
  CREATE INDEX "_pages_v_blocks_pictures_2_items_image_idx" ON "_pages_v_blocks_pictures_2_items" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_pictures_2_order_idx" ON "_pages_v_blocks_pictures_2" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_pictures_2_parent_id_idx" ON "_pages_v_blocks_pictures_2" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_pictures_2_path_idx" ON "_pages_v_blocks_pictures_2" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_pictures_2_locale_idx" ON "_pages_v_blocks_pictures_2" USING btree ("_locale");
  CREATE INDEX "_pages_v_blocks_key_figures_2_items_order_idx" ON "_pages_v_blocks_key_figures_2_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_key_figures_2_items_parent_id_idx" ON "_pages_v_blocks_key_figures_2_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_key_figures_2_items_locale_idx" ON "_pages_v_blocks_key_figures_2_items" USING btree ("_locale");
  CREATE INDEX "_pages_v_blocks_key_figures_2_order_idx" ON "_pages_v_blocks_key_figures_2" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_key_figures_2_parent_id_idx" ON "_pages_v_blocks_key_figures_2" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_key_figures_2_path_idx" ON "_pages_v_blocks_key_figures_2" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_key_figures_2_locale_idx" ON "_pages_v_blocks_key_figures_2" USING btree ("_locale");
  CREATE INDEX "_pages_v_blocks_chart_2_annotations_order_idx" ON "_pages_v_blocks_chart_2_annotations" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_chart_2_annotations_parent_id_idx" ON "_pages_v_blocks_chart_2_annotations" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_chart_2_annotations_locale_idx" ON "_pages_v_blocks_chart_2_annotations" USING btree ("_locale");
  CREATE INDEX "_pages_v_blocks_chart_2_order_idx" ON "_pages_v_blocks_chart_2" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_chart_2_parent_id_idx" ON "_pages_v_blocks_chart_2" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_chart_2_path_idx" ON "_pages_v_blocks_chart_2" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_chart_2_locale_idx" ON "_pages_v_blocks_chart_2" USING btree ("_locale");
  CREATE INDEX "_pages_v_blocks_data_table_2_order_idx" ON "_pages_v_blocks_data_table_2" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_data_table_2_parent_id_idx" ON "_pages_v_blocks_data_table_2" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_data_table_2_path_idx" ON "_pages_v_blocks_data_table_2" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_data_table_2_locale_idx" ON "_pages_v_blocks_data_table_2" USING btree ("_locale");
  CREATE INDEX "regional_communities_blocks_community_header_links_order_idx" ON "regional_communities_blocks_community_header_links" USING btree ("_order");
  CREATE INDEX "regional_communities_blocks_community_header_links_parent_id_idx" ON "regional_communities_blocks_community_header_links" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "regional_communities_blocks_community_header_links_locales_l" ON "regional_communities_blocks_community_header_links_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "regional_communities_blocks_text_section_order_idx" ON "regional_communities_blocks_text_section" USING btree ("_order");
  CREATE INDEX "regional_communities_blocks_text_section_parent_id_idx" ON "regional_communities_blocks_text_section" USING btree ("_parent_id");
  CREATE INDEX "regional_communities_blocks_text_section_path_idx" ON "regional_communities_blocks_text_section" USING btree ("_path");
  CREATE UNIQUE INDEX "regional_communities_blocks_text_section_locales_locale_pare" ON "regional_communities_blocks_text_section_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "regional_communities_blocks_pictures_items_order_idx" ON "regional_communities_blocks_pictures_items" USING btree ("_order");
  CREATE INDEX "regional_communities_blocks_pictures_items_parent_id_idx" ON "regional_communities_blocks_pictures_items" USING btree ("_parent_id");
  CREATE INDEX "regional_communities_blocks_pictures_items_image_idx" ON "regional_communities_blocks_pictures_items" USING btree ("image_id");
  CREATE UNIQUE INDEX "regional_communities_blocks_pictures_items_locales_locale_pa" ON "regional_communities_blocks_pictures_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "regional_communities_blocks_pictures_order_idx" ON "regional_communities_blocks_pictures" USING btree ("_order");
  CREATE INDEX "regional_communities_blocks_pictures_parent_id_idx" ON "regional_communities_blocks_pictures" USING btree ("_parent_id");
  CREATE INDEX "regional_communities_blocks_pictures_path_idx" ON "regional_communities_blocks_pictures" USING btree ("_path");
  CREATE UNIQUE INDEX "regional_communities_blocks_pictures_locales_locale_parent_i" ON "regional_communities_blocks_pictures_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "regional_communities_blocks_key_figures_items_order_idx" ON "regional_communities_blocks_key_figures_items" USING btree ("_order");
  CREATE INDEX "regional_communities_blocks_key_figures_items_parent_id_idx" ON "regional_communities_blocks_key_figures_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "regional_communities_blocks_key_figures_items_locales_locale" ON "regional_communities_blocks_key_figures_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "regional_communities_blocks_key_figures_order_idx" ON "regional_communities_blocks_key_figures" USING btree ("_order");
  CREATE INDEX "regional_communities_blocks_key_figures_parent_id_idx" ON "regional_communities_blocks_key_figures" USING btree ("_parent_id");
  CREATE INDEX "regional_communities_blocks_key_figures_path_idx" ON "regional_communities_blocks_key_figures" USING btree ("_path");
  CREATE UNIQUE INDEX "regional_communities_blocks_key_figures_locales_locale_paren" ON "regional_communities_blocks_key_figures_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "regional_communities_blocks_chart_annotations_order_idx" ON "regional_communities_blocks_chart_annotations" USING btree ("_order");
  CREATE INDEX "regional_communities_blocks_chart_annotations_parent_id_idx" ON "regional_communities_blocks_chart_annotations" USING btree ("_parent_id");
  CREATE INDEX "regional_communities_blocks_chart_order_idx" ON "regional_communities_blocks_chart" USING btree ("_order");
  CREATE INDEX "regional_communities_blocks_chart_parent_id_idx" ON "regional_communities_blocks_chart" USING btree ("_parent_id");
  CREATE INDEX "regional_communities_blocks_chart_path_idx" ON "regional_communities_blocks_chart" USING btree ("_path");
  CREATE UNIQUE INDEX "regional_communities_blocks_chart_locales_locale_parent_id_u" ON "regional_communities_blocks_chart_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "regional_communities_blocks_data_table_order_idx" ON "regional_communities_blocks_data_table" USING btree ("_order");
  CREATE INDEX "regional_communities_blocks_data_table_parent_id_idx" ON "regional_communities_blocks_data_table" USING btree ("_parent_id");
  CREATE INDEX "regional_communities_blocks_data_table_path_idx" ON "regional_communities_blocks_data_table" USING btree ("_path");
  CREATE UNIQUE INDEX "regional_communities_blocks_data_table_locales_locale_parent" ON "regional_communities_blocks_data_table_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "regional_communities_blocks_community_header_2_links_order_idx" ON "regional_communities_blocks_community_header_2_links" USING btree ("_order");
  CREATE INDEX "regional_communities_blocks_community_header_2_links_parent_id_idx" ON "regional_communities_blocks_community_header_2_links" USING btree ("_parent_id");
  CREATE INDEX "regional_communities_blocks_community_header_2_links_locale_idx" ON "regional_communities_blocks_community_header_2_links" USING btree ("_locale");
  CREATE INDEX "regional_communities_blocks_text_section_2_order_idx" ON "regional_communities_blocks_text_section_2" USING btree ("_order");
  CREATE INDEX "regional_communities_blocks_text_section_2_parent_id_idx" ON "regional_communities_blocks_text_section_2" USING btree ("_parent_id");
  CREATE INDEX "regional_communities_blocks_text_section_2_path_idx" ON "regional_communities_blocks_text_section_2" USING btree ("_path");
  CREATE INDEX "regional_communities_blocks_text_section_2_locale_idx" ON "regional_communities_blocks_text_section_2" USING btree ("_locale");
  CREATE INDEX "regional_communities_blocks_pictures_2_items_order_idx" ON "regional_communities_blocks_pictures_2_items" USING btree ("_order");
  CREATE INDEX "regional_communities_blocks_pictures_2_items_parent_id_idx" ON "regional_communities_blocks_pictures_2_items" USING btree ("_parent_id");
  CREATE INDEX "regional_communities_blocks_pictures_2_items_locale_idx" ON "regional_communities_blocks_pictures_2_items" USING btree ("_locale");
  CREATE INDEX "regional_communities_blocks_pictures_2_items_image_idx" ON "regional_communities_blocks_pictures_2_items" USING btree ("image_id");
  CREATE INDEX "regional_communities_blocks_pictures_2_order_idx" ON "regional_communities_blocks_pictures_2" USING btree ("_order");
  CREATE INDEX "regional_communities_blocks_pictures_2_parent_id_idx" ON "regional_communities_blocks_pictures_2" USING btree ("_parent_id");
  CREATE INDEX "regional_communities_blocks_pictures_2_path_idx" ON "regional_communities_blocks_pictures_2" USING btree ("_path");
  CREATE INDEX "regional_communities_blocks_pictures_2_locale_idx" ON "regional_communities_blocks_pictures_2" USING btree ("_locale");
  CREATE INDEX "regional_communities_blocks_key_figures_2_items_order_idx" ON "regional_communities_blocks_key_figures_2_items" USING btree ("_order");
  CREATE INDEX "regional_communities_blocks_key_figures_2_items_parent_id_idx" ON "regional_communities_blocks_key_figures_2_items" USING btree ("_parent_id");
  CREATE INDEX "regional_communities_blocks_key_figures_2_items_locale_idx" ON "regional_communities_blocks_key_figures_2_items" USING btree ("_locale");
  CREATE INDEX "regional_communities_blocks_key_figures_2_order_idx" ON "regional_communities_blocks_key_figures_2" USING btree ("_order");
  CREATE INDEX "regional_communities_blocks_key_figures_2_parent_id_idx" ON "regional_communities_blocks_key_figures_2" USING btree ("_parent_id");
  CREATE INDEX "regional_communities_blocks_key_figures_2_path_idx" ON "regional_communities_blocks_key_figures_2" USING btree ("_path");
  CREATE INDEX "regional_communities_blocks_key_figures_2_locale_idx" ON "regional_communities_blocks_key_figures_2" USING btree ("_locale");
  CREATE INDEX "regional_communities_blocks_chart_2_annotations_order_idx" ON "regional_communities_blocks_chart_2_annotations" USING btree ("_order");
  CREATE INDEX "regional_communities_blocks_chart_2_annotations_parent_id_idx" ON "regional_communities_blocks_chart_2_annotations" USING btree ("_parent_id");
  CREATE INDEX "regional_communities_blocks_chart_2_annotations_locale_idx" ON "regional_communities_blocks_chart_2_annotations" USING btree ("_locale");
  CREATE INDEX "regional_communities_blocks_chart_2_order_idx" ON "regional_communities_blocks_chart_2" USING btree ("_order");
  CREATE INDEX "regional_communities_blocks_chart_2_parent_id_idx" ON "regional_communities_blocks_chart_2" USING btree ("_parent_id");
  CREATE INDEX "regional_communities_blocks_chart_2_path_idx" ON "regional_communities_blocks_chart_2" USING btree ("_path");
  CREATE INDEX "regional_communities_blocks_chart_2_locale_idx" ON "regional_communities_blocks_chart_2" USING btree ("_locale");
  CREATE INDEX "regional_communities_blocks_data_table_2_order_idx" ON "regional_communities_blocks_data_table_2" USING btree ("_order");
  CREATE INDEX "regional_communities_blocks_data_table_2_parent_id_idx" ON "regional_communities_blocks_data_table_2" USING btree ("_parent_id");
  CREATE INDEX "regional_communities_blocks_data_table_2_path_idx" ON "regional_communities_blocks_data_table_2" USING btree ("_path");
  CREATE INDEX "regional_communities_blocks_data_table_2_locale_idx" ON "regional_communities_blocks_data_table_2" USING btree ("_locale");
  CREATE INDEX "_regional_communities_v_blocks_community_header_links_order_idx" ON "_regional_communities_v_blocks_community_header_links" USING btree ("_order");
  CREATE INDEX "_regional_communities_v_blocks_community_header_links_parent_id_idx" ON "_regional_communities_v_blocks_community_header_links" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_regional_communities_v_blocks_community_header_links_locale" ON "_regional_communities_v_blocks_community_header_links_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_regional_communities_v_blocks_text_section_order_idx" ON "_regional_communities_v_blocks_text_section" USING btree ("_order");
  CREATE INDEX "_regional_communities_v_blocks_text_section_parent_id_idx" ON "_regional_communities_v_blocks_text_section" USING btree ("_parent_id");
  CREATE INDEX "_regional_communities_v_blocks_text_section_path_idx" ON "_regional_communities_v_blocks_text_section" USING btree ("_path");
  CREATE UNIQUE INDEX "_regional_communities_v_blocks_text_section_locales_locale_p" ON "_regional_communities_v_blocks_text_section_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_regional_communities_v_blocks_pictures_items_order_idx" ON "_regional_communities_v_blocks_pictures_items" USING btree ("_order");
  CREATE INDEX "_regional_communities_v_blocks_pictures_items_parent_id_idx" ON "_regional_communities_v_blocks_pictures_items" USING btree ("_parent_id");
  CREATE INDEX "_regional_communities_v_blocks_pictures_items_image_idx" ON "_regional_communities_v_blocks_pictures_items" USING btree ("image_id");
  CREATE UNIQUE INDEX "_regional_communities_v_blocks_pictures_items_locales_locale" ON "_regional_communities_v_blocks_pictures_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_regional_communities_v_blocks_pictures_order_idx" ON "_regional_communities_v_blocks_pictures" USING btree ("_order");
  CREATE INDEX "_regional_communities_v_blocks_pictures_parent_id_idx" ON "_regional_communities_v_blocks_pictures" USING btree ("_parent_id");
  CREATE INDEX "_regional_communities_v_blocks_pictures_path_idx" ON "_regional_communities_v_blocks_pictures" USING btree ("_path");
  CREATE UNIQUE INDEX "_regional_communities_v_blocks_pictures_locales_locale_paren" ON "_regional_communities_v_blocks_pictures_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_regional_communities_v_blocks_key_figures_items_order_idx" ON "_regional_communities_v_blocks_key_figures_items" USING btree ("_order");
  CREATE INDEX "_regional_communities_v_blocks_key_figures_items_parent_id_idx" ON "_regional_communities_v_blocks_key_figures_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_regional_communities_v_blocks_key_figures_items_locales_loc" ON "_regional_communities_v_blocks_key_figures_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_regional_communities_v_blocks_key_figures_order_idx" ON "_regional_communities_v_blocks_key_figures" USING btree ("_order");
  CREATE INDEX "_regional_communities_v_blocks_key_figures_parent_id_idx" ON "_regional_communities_v_blocks_key_figures" USING btree ("_parent_id");
  CREATE INDEX "_regional_communities_v_blocks_key_figures_path_idx" ON "_regional_communities_v_blocks_key_figures" USING btree ("_path");
  CREATE UNIQUE INDEX "_regional_communities_v_blocks_key_figures_locales_locale_pa" ON "_regional_communities_v_blocks_key_figures_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_regional_communities_v_blocks_chart_annotations_order_idx" ON "_regional_communities_v_blocks_chart_annotations" USING btree ("_order");
  CREATE INDEX "_regional_communities_v_blocks_chart_annotations_parent_id_idx" ON "_regional_communities_v_blocks_chart_annotations" USING btree ("_parent_id");
  CREATE INDEX "_regional_communities_v_blocks_chart_order_idx" ON "_regional_communities_v_blocks_chart" USING btree ("_order");
  CREATE INDEX "_regional_communities_v_blocks_chart_parent_id_idx" ON "_regional_communities_v_blocks_chart" USING btree ("_parent_id");
  CREATE INDEX "_regional_communities_v_blocks_chart_path_idx" ON "_regional_communities_v_blocks_chart" USING btree ("_path");
  CREATE UNIQUE INDEX "_regional_communities_v_blocks_chart_locales_locale_parent_i" ON "_regional_communities_v_blocks_chart_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_regional_communities_v_blocks_data_table_order_idx" ON "_regional_communities_v_blocks_data_table" USING btree ("_order");
  CREATE INDEX "_regional_communities_v_blocks_data_table_parent_id_idx" ON "_regional_communities_v_blocks_data_table" USING btree ("_parent_id");
  CREATE INDEX "_regional_communities_v_blocks_data_table_path_idx" ON "_regional_communities_v_blocks_data_table" USING btree ("_path");
  CREATE UNIQUE INDEX "_regional_communities_v_blocks_data_table_locales_locale_par" ON "_regional_communities_v_blocks_data_table_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_regional_communities_v_blocks_community_header_2_links_order_idx" ON "_regional_communities_v_blocks_community_header_2_links" USING btree ("_order");
  CREATE INDEX "_regional_communities_v_blocks_community_header_2_links_parent_id_idx" ON "_regional_communities_v_blocks_community_header_2_links" USING btree ("_parent_id");
  CREATE INDEX "_regional_communities_v_blocks_community_header_2_links_locale_idx" ON "_regional_communities_v_blocks_community_header_2_links" USING btree ("_locale");
  CREATE INDEX "_regional_communities_v_blocks_text_section_2_order_idx" ON "_regional_communities_v_blocks_text_section_2" USING btree ("_order");
  CREATE INDEX "_regional_communities_v_blocks_text_section_2_parent_id_idx" ON "_regional_communities_v_blocks_text_section_2" USING btree ("_parent_id");
  CREATE INDEX "_regional_communities_v_blocks_text_section_2_path_idx" ON "_regional_communities_v_blocks_text_section_2" USING btree ("_path");
  CREATE INDEX "_regional_communities_v_blocks_text_section_2_locale_idx" ON "_regional_communities_v_blocks_text_section_2" USING btree ("_locale");
  CREATE INDEX "_regional_communities_v_blocks_pictures_2_items_order_idx" ON "_regional_communities_v_blocks_pictures_2_items" USING btree ("_order");
  CREATE INDEX "_regional_communities_v_blocks_pictures_2_items_parent_id_idx" ON "_regional_communities_v_blocks_pictures_2_items" USING btree ("_parent_id");
  CREATE INDEX "_regional_communities_v_blocks_pictures_2_items_locale_idx" ON "_regional_communities_v_blocks_pictures_2_items" USING btree ("_locale");
  CREATE INDEX "_regional_communities_v_blocks_pictures_2_items_image_idx" ON "_regional_communities_v_blocks_pictures_2_items" USING btree ("image_id");
  CREATE INDEX "_regional_communities_v_blocks_pictures_2_order_idx" ON "_regional_communities_v_blocks_pictures_2" USING btree ("_order");
  CREATE INDEX "_regional_communities_v_blocks_pictures_2_parent_id_idx" ON "_regional_communities_v_blocks_pictures_2" USING btree ("_parent_id");
  CREATE INDEX "_regional_communities_v_blocks_pictures_2_path_idx" ON "_regional_communities_v_blocks_pictures_2" USING btree ("_path");
  CREATE INDEX "_regional_communities_v_blocks_pictures_2_locale_idx" ON "_regional_communities_v_blocks_pictures_2" USING btree ("_locale");
  CREATE INDEX "_regional_communities_v_blocks_key_figures_2_items_order_idx" ON "_regional_communities_v_blocks_key_figures_2_items" USING btree ("_order");
  CREATE INDEX "_regional_communities_v_blocks_key_figures_2_items_parent_id_idx" ON "_regional_communities_v_blocks_key_figures_2_items" USING btree ("_parent_id");
  CREATE INDEX "_regional_communities_v_blocks_key_figures_2_items_locale_idx" ON "_regional_communities_v_blocks_key_figures_2_items" USING btree ("_locale");
  CREATE INDEX "_regional_communities_v_blocks_key_figures_2_order_idx" ON "_regional_communities_v_blocks_key_figures_2" USING btree ("_order");
  CREATE INDEX "_regional_communities_v_blocks_key_figures_2_parent_id_idx" ON "_regional_communities_v_blocks_key_figures_2" USING btree ("_parent_id");
  CREATE INDEX "_regional_communities_v_blocks_key_figures_2_path_idx" ON "_regional_communities_v_blocks_key_figures_2" USING btree ("_path");
  CREATE INDEX "_regional_communities_v_blocks_key_figures_2_locale_idx" ON "_regional_communities_v_blocks_key_figures_2" USING btree ("_locale");
  CREATE INDEX "_regional_communities_v_blocks_chart_2_annotations_order_idx" ON "_regional_communities_v_blocks_chart_2_annotations" USING btree ("_order");
  CREATE INDEX "_regional_communities_v_blocks_chart_2_annotations_parent_id_idx" ON "_regional_communities_v_blocks_chart_2_annotations" USING btree ("_parent_id");
  CREATE INDEX "_regional_communities_v_blocks_chart_2_annotations_locale_idx" ON "_regional_communities_v_blocks_chart_2_annotations" USING btree ("_locale");
  CREATE INDEX "_regional_communities_v_blocks_chart_2_order_idx" ON "_regional_communities_v_blocks_chart_2" USING btree ("_order");
  CREATE INDEX "_regional_communities_v_blocks_chart_2_parent_id_idx" ON "_regional_communities_v_blocks_chart_2" USING btree ("_parent_id");
  CREATE INDEX "_regional_communities_v_blocks_chart_2_path_idx" ON "_regional_communities_v_blocks_chart_2" USING btree ("_path");
  CREATE INDEX "_regional_communities_v_blocks_chart_2_locale_idx" ON "_regional_communities_v_blocks_chart_2" USING btree ("_locale");
  CREATE INDEX "_regional_communities_v_blocks_data_table_2_order_idx" ON "_regional_communities_v_blocks_data_table_2" USING btree ("_order");
  CREATE INDEX "_regional_communities_v_blocks_data_table_2_parent_id_idx" ON "_regional_communities_v_blocks_data_table_2" USING btree ("_parent_id");
  CREATE INDEX "_regional_communities_v_blocks_data_table_2_path_idx" ON "_regional_communities_v_blocks_data_table_2" USING btree ("_path");
  CREATE INDEX "_regional_communities_v_blocks_data_table_2_locale_idx" ON "_regional_communities_v_blocks_data_table_2" USING btree ("_locale");
  CREATE INDEX "special_communities_blocks_community_header_links_order_idx" ON "special_communities_blocks_community_header_links" USING btree ("_order");
  CREATE INDEX "special_communities_blocks_community_header_links_parent_id_idx" ON "special_communities_blocks_community_header_links" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "special_communities_blocks_community_header_links_locales_lo" ON "special_communities_blocks_community_header_links_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "special_communities_blocks_community_header_order_idx" ON "special_communities_blocks_community_header" USING btree ("_order");
  CREATE INDEX "special_communities_blocks_community_header_parent_id_idx" ON "special_communities_blocks_community_header" USING btree ("_parent_id");
  CREATE INDEX "special_communities_blocks_community_header_path_idx" ON "special_communities_blocks_community_header" USING btree ("_path");
  CREATE INDEX "special_communities_blocks_community_header_image_image__idx" ON "special_communities_blocks_community_header" USING btree ("image_asset_id");
  CREATE UNIQUE INDEX "special_communities_blocks_community_header_locales_locale_p" ON "special_communities_blocks_community_header_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "special_communities_blocks_hero1_links_order_idx" ON "special_communities_blocks_hero1_links" USING btree ("_order");
  CREATE INDEX "special_communities_blocks_hero1_links_parent_id_idx" ON "special_communities_blocks_hero1_links" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "special_communities_blocks_hero1_links_locales_locale_parent" ON "special_communities_blocks_hero1_links_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "special_communities_blocks_hero1_order_idx" ON "special_communities_blocks_hero1" USING btree ("_order");
  CREATE INDEX "special_communities_blocks_hero1_parent_id_idx" ON "special_communities_blocks_hero1" USING btree ("_parent_id");
  CREATE INDEX "special_communities_blocks_hero1_path_idx" ON "special_communities_blocks_hero1" USING btree ("_path");
  CREATE INDEX "special_communities_blocks_hero1_image_image_asset_idx" ON "special_communities_blocks_hero1" USING btree ("image_asset_id");
  CREATE INDEX "special_communities_blocks_hero1_background_background_s_idx" ON "special_communities_blocks_hero1" USING btree ("background_svg_pattern_id");
  CREATE INDEX "special_communities_blocks_hero1_background_image_backgr_idx" ON "special_communities_blocks_hero1" USING btree ("background_image_asset_id");
  CREATE UNIQUE INDEX "special_communities_blocks_hero1_locales_locale_parent_id_un" ON "special_communities_blocks_hero1_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "special_communities_blocks_hero2_links_order_idx" ON "special_communities_blocks_hero2_links" USING btree ("_order");
  CREATE INDEX "special_communities_blocks_hero2_links_parent_id_idx" ON "special_communities_blocks_hero2_links" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "special_communities_blocks_hero2_links_locales_locale_parent" ON "special_communities_blocks_hero2_links_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "special_communities_blocks_hero2_order_idx" ON "special_communities_blocks_hero2" USING btree ("_order");
  CREATE INDEX "special_communities_blocks_hero2_parent_id_idx" ON "special_communities_blocks_hero2" USING btree ("_parent_id");
  CREATE INDEX "special_communities_blocks_hero2_path_idx" ON "special_communities_blocks_hero2" USING btree ("_path");
  CREATE INDEX "special_communities_blocks_hero2_background_background_s_idx" ON "special_communities_blocks_hero2" USING btree ("background_svg_pattern_id");
  CREATE INDEX "special_communities_blocks_hero2_background_image_backgr_idx" ON "special_communities_blocks_hero2" USING btree ("background_image_asset_id");
  CREATE UNIQUE INDEX "special_communities_blocks_hero2_locales_locale_parent_id_un" ON "special_communities_blocks_hero2_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "special_communities_blocks_section_header_order_idx" ON "special_communities_blocks_section_header" USING btree ("_order");
  CREATE INDEX "special_communities_blocks_section_header_parent_id_idx" ON "special_communities_blocks_section_header" USING btree ("_parent_id");
  CREATE INDEX "special_communities_blocks_section_header_path_idx" ON "special_communities_blocks_section_header" USING btree ("_path");
  CREATE UNIQUE INDEX "special_communities_blocks_section_header_locales_locale_par" ON "special_communities_blocks_section_header_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "special_communities_blocks_split_content_order_idx" ON "special_communities_blocks_split_content" USING btree ("_order");
  CREATE INDEX "special_communities_blocks_split_content_parent_id_idx" ON "special_communities_blocks_split_content" USING btree ("_parent_id");
  CREATE INDEX "special_communities_blocks_split_content_path_idx" ON "special_communities_blocks_split_content" USING btree ("_path");
  CREATE UNIQUE INDEX "special_communities_blocks_split_content_locales_locale_pare" ON "special_communities_blocks_split_content_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "special_communities_blocks_split_image_order_idx" ON "special_communities_blocks_split_image" USING btree ("_order");
  CREATE INDEX "special_communities_blocks_split_image_parent_id_idx" ON "special_communities_blocks_split_image" USING btree ("_parent_id");
  CREATE INDEX "special_communities_blocks_split_image_path_idx" ON "special_communities_blocks_split_image" USING btree ("_path");
  CREATE INDEX "special_communities_blocks_split_image_image_image_asset_idx" ON "special_communities_blocks_split_image" USING btree ("image_asset_id");
  CREATE UNIQUE INDEX "special_communities_blocks_split_image_locales_locale_parent" ON "special_communities_blocks_split_image_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "special_communities_blocks_split_row_order_idx" ON "special_communities_blocks_split_row" USING btree ("_order");
  CREATE INDEX "special_communities_blocks_split_row_parent_id_idx" ON "special_communities_blocks_split_row" USING btree ("_parent_id");
  CREATE INDEX "special_communities_blocks_split_row_path_idx" ON "special_communities_blocks_split_row" USING btree ("_path");
  CREATE UNIQUE INDEX "special_communities_blocks_split_row_locales_locale_parent_i" ON "special_communities_blocks_split_row_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "special_communities_blocks_text_section_order_idx" ON "special_communities_blocks_text_section" USING btree ("_order");
  CREATE INDEX "special_communities_blocks_text_section_parent_id_idx" ON "special_communities_blocks_text_section" USING btree ("_parent_id");
  CREATE INDEX "special_communities_blocks_text_section_path_idx" ON "special_communities_blocks_text_section" USING btree ("_path");
  CREATE UNIQUE INDEX "special_communities_blocks_text_section_locales_locale_paren" ON "special_communities_blocks_text_section_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "special_communities_blocks_pictures_items_order_idx" ON "special_communities_blocks_pictures_items" USING btree ("_order");
  CREATE INDEX "special_communities_blocks_pictures_items_parent_id_idx" ON "special_communities_blocks_pictures_items" USING btree ("_parent_id");
  CREATE INDEX "special_communities_blocks_pictures_items_image_idx" ON "special_communities_blocks_pictures_items" USING btree ("image_id");
  CREATE UNIQUE INDEX "special_communities_blocks_pictures_items_locales_locale_par" ON "special_communities_blocks_pictures_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "special_communities_blocks_pictures_order_idx" ON "special_communities_blocks_pictures" USING btree ("_order");
  CREATE INDEX "special_communities_blocks_pictures_parent_id_idx" ON "special_communities_blocks_pictures" USING btree ("_parent_id");
  CREATE INDEX "special_communities_blocks_pictures_path_idx" ON "special_communities_blocks_pictures" USING btree ("_path");
  CREATE UNIQUE INDEX "special_communities_blocks_pictures_locales_locale_parent_id" ON "special_communities_blocks_pictures_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "special_communities_blocks_carousel1_images_order_idx" ON "special_communities_blocks_carousel1_images" USING btree ("_order");
  CREATE INDEX "special_communities_blocks_carousel1_images_parent_id_idx" ON "special_communities_blocks_carousel1_images" USING btree ("_parent_id");
  CREATE INDEX "special_communities_blocks_carousel1_images_asset_idx" ON "special_communities_blocks_carousel1_images" USING btree ("asset_id");
  CREATE UNIQUE INDEX "special_communities_blocks_carousel1_images_locales_locale_p" ON "special_communities_blocks_carousel1_images_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "special_communities_blocks_carousel1_order_idx" ON "special_communities_blocks_carousel1" USING btree ("_order");
  CREATE INDEX "special_communities_blocks_carousel1_parent_id_idx" ON "special_communities_blocks_carousel1" USING btree ("_parent_id");
  CREATE INDEX "special_communities_blocks_carousel1_path_idx" ON "special_communities_blocks_carousel1" USING btree ("_path");
  CREATE INDEX "special_communities_blocks_carousel1_background_backgrou_idx" ON "special_communities_blocks_carousel1" USING btree ("background_svg_pattern_id");
  CREATE INDEX "special_communities_blocks_carousel1_background_image_ba_idx" ON "special_communities_blocks_carousel1" USING btree ("background_image_asset_id");
  CREATE UNIQUE INDEX "special_communities_blocks_carousel1_locales_locale_parent_i" ON "special_communities_blocks_carousel1_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "special_communities_blocks_timeline_row_timelines_order_idx" ON "special_communities_blocks_timeline_row_timelines" USING btree ("_order");
  CREATE INDEX "special_communities_blocks_timeline_row_timelines_parent_id_idx" ON "special_communities_blocks_timeline_row_timelines" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "special_communities_blocks_timeline_row_timelines_locales_lo" ON "special_communities_blocks_timeline_row_timelines_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "special_communities_blocks_timeline_row_order_idx" ON "special_communities_blocks_timeline_row" USING btree ("_order");
  CREATE INDEX "special_communities_blocks_timeline_row_parent_id_idx" ON "special_communities_blocks_timeline_row" USING btree ("_parent_id");
  CREATE INDEX "special_communities_blocks_timeline_row_path_idx" ON "special_communities_blocks_timeline_row" USING btree ("_path");
  CREATE UNIQUE INDEX "special_communities_blocks_timeline_row_locales_locale_paren" ON "special_communities_blocks_timeline_row_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "special_communities_blocks_faqs_faqs_order_idx" ON "special_communities_blocks_faqs_faqs" USING btree ("_order");
  CREATE INDEX "special_communities_blocks_faqs_faqs_parent_id_idx" ON "special_communities_blocks_faqs_faqs" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "special_communities_blocks_faqs_faqs_locales_locale_parent_i" ON "special_communities_blocks_faqs_faqs_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "special_communities_blocks_faqs_order_idx" ON "special_communities_blocks_faqs" USING btree ("_order");
  CREATE INDEX "special_communities_blocks_faqs_parent_id_idx" ON "special_communities_blocks_faqs" USING btree ("_parent_id");
  CREATE INDEX "special_communities_blocks_faqs_path_idx" ON "special_communities_blocks_faqs" USING btree ("_path");
  CREATE UNIQUE INDEX "special_communities_blocks_faqs_locales_locale_parent_id_uni" ON "special_communities_blocks_faqs_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "special_communities_blocks_content_feed_kinds_order_idx" ON "special_communities_blocks_content_feed_kinds" USING btree ("order");
  CREATE INDEX "special_communities_blocks_content_feed_kinds_parent_idx" ON "special_communities_blocks_content_feed_kinds" USING btree ("parent_id");
  CREATE INDEX "special_communities_blocks_content_feed_filters_regions_order_idx" ON "special_communities_blocks_content_feed_filters_regions" USING btree ("order");
  CREATE INDEX "special_communities_blocks_content_feed_filters_regions_parent_idx" ON "special_communities_blocks_content_feed_filters_regions" USING btree ("parent_id");
  CREATE INDEX "special_communities_blocks_content_feed_order_idx" ON "special_communities_blocks_content_feed" USING btree ("_order");
  CREATE INDEX "special_communities_blocks_content_feed_parent_id_idx" ON "special_communities_blocks_content_feed" USING btree ("_parent_id");
  CREATE INDEX "special_communities_blocks_content_feed_path_idx" ON "special_communities_blocks_content_feed" USING btree ("_path");
  CREATE UNIQUE INDEX "special_communities_blocks_content_feed_locales_locale_paren" ON "special_communities_blocks_content_feed_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "special_communities_blocks_key_figures_items_order_idx" ON "special_communities_blocks_key_figures_items" USING btree ("_order");
  CREATE INDEX "special_communities_blocks_key_figures_items_parent_id_idx" ON "special_communities_blocks_key_figures_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "special_communities_blocks_key_figures_items_locales_locale_" ON "special_communities_blocks_key_figures_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "special_communities_blocks_key_figures_order_idx" ON "special_communities_blocks_key_figures" USING btree ("_order");
  CREATE INDEX "special_communities_blocks_key_figures_parent_id_idx" ON "special_communities_blocks_key_figures" USING btree ("_parent_id");
  CREATE INDEX "special_communities_blocks_key_figures_path_idx" ON "special_communities_blocks_key_figures" USING btree ("_path");
  CREATE UNIQUE INDEX "special_communities_blocks_key_figures_locales_locale_parent" ON "special_communities_blocks_key_figures_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "special_communities_blocks_chart_annotations_order_idx" ON "special_communities_blocks_chart_annotations" USING btree ("_order");
  CREATE INDEX "special_communities_blocks_chart_annotations_parent_id_idx" ON "special_communities_blocks_chart_annotations" USING btree ("_parent_id");
  CREATE INDEX "special_communities_blocks_chart_order_idx" ON "special_communities_blocks_chart" USING btree ("_order");
  CREATE INDEX "special_communities_blocks_chart_parent_id_idx" ON "special_communities_blocks_chart" USING btree ("_parent_id");
  CREATE INDEX "special_communities_blocks_chart_path_idx" ON "special_communities_blocks_chart" USING btree ("_path");
  CREATE UNIQUE INDEX "special_communities_blocks_chart_locales_locale_parent_id_un" ON "special_communities_blocks_chart_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "special_communities_blocks_data_table_order_idx" ON "special_communities_blocks_data_table" USING btree ("_order");
  CREATE INDEX "special_communities_blocks_data_table_parent_id_idx" ON "special_communities_blocks_data_table" USING btree ("_parent_id");
  CREATE INDEX "special_communities_blocks_data_table_path_idx" ON "special_communities_blocks_data_table" USING btree ("_path");
  CREATE UNIQUE INDEX "special_communities_blocks_data_table_locales_locale_parent_" ON "special_communities_blocks_data_table_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "special_communities_blocks_events_calendar_order_idx" ON "special_communities_blocks_events_calendar" USING btree ("_order");
  CREATE INDEX "special_communities_blocks_events_calendar_parent_id_idx" ON "special_communities_blocks_events_calendar" USING btree ("_parent_id");
  CREATE INDEX "special_communities_blocks_events_calendar_path_idx" ON "special_communities_blocks_events_calendar" USING btree ("_path");
  CREATE UNIQUE INDEX "special_communities_blocks_events_calendar_locales_locale_pa" ON "special_communities_blocks_events_calendar_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "special_communities_blocks_people_widget_order_idx" ON "special_communities_blocks_people_widget" USING btree ("_order");
  CREATE INDEX "special_communities_blocks_people_widget_parent_id_idx" ON "special_communities_blocks_people_widget" USING btree ("_parent_id");
  CREATE INDEX "special_communities_blocks_people_widget_path_idx" ON "special_communities_blocks_people_widget" USING btree ("_path");
  CREATE UNIQUE INDEX "special_communities_blocks_people_widget_locales_locale_pare" ON "special_communities_blocks_people_widget_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "special_communities_blocks_grid_card_order_idx" ON "special_communities_blocks_grid_card" USING btree ("_order");
  CREATE INDEX "special_communities_blocks_grid_card_parent_id_idx" ON "special_communities_blocks_grid_card" USING btree ("_parent_id");
  CREATE INDEX "special_communities_blocks_grid_card_path_idx" ON "special_communities_blocks_grid_card" USING btree ("_path");
  CREATE INDEX "special_communities_blocks_grid_card_image_image_asset_idx" ON "special_communities_blocks_grid_card" USING btree ("image_asset_id");
  CREATE UNIQUE INDEX "special_communities_blocks_grid_card_locales_locale_parent_i" ON "special_communities_blocks_grid_card_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "special_communities_blocks_grid_agenda_order_idx" ON "special_communities_blocks_grid_agenda" USING btree ("_order");
  CREATE INDEX "special_communities_blocks_grid_agenda_parent_id_idx" ON "special_communities_blocks_grid_agenda" USING btree ("_parent_id");
  CREATE INDEX "special_communities_blocks_grid_agenda_path_idx" ON "special_communities_blocks_grid_agenda" USING btree ("_path");
  CREATE INDEX "special_communities_blocks_grid_agenda_agenda_idx" ON "special_communities_blocks_grid_agenda" USING btree ("agenda_id");
  CREATE INDEX "special_communities_blocks_grid_news_order_idx" ON "special_communities_blocks_grid_news" USING btree ("_order");
  CREATE INDEX "special_communities_blocks_grid_news_parent_id_idx" ON "special_communities_blocks_grid_news" USING btree ("_parent_id");
  CREATE INDEX "special_communities_blocks_grid_news_path_idx" ON "special_communities_blocks_grid_news" USING btree ("_path");
  CREATE INDEX "special_communities_blocks_grid_news_news_post_idx" ON "special_communities_blocks_grid_news" USING btree ("news_post_id");
  CREATE UNIQUE INDEX "special_communities_blocks_grid_news_locales_locale_parent_i" ON "special_communities_blocks_grid_news_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "special_communities_blocks_grid_row_order_idx" ON "special_communities_blocks_grid_row" USING btree ("_order");
  CREATE INDEX "special_communities_blocks_grid_row_parent_id_idx" ON "special_communities_blocks_grid_row" USING btree ("_parent_id");
  CREATE INDEX "special_communities_blocks_grid_row_path_idx" ON "special_communities_blocks_grid_row" USING btree ("_path");
  CREATE INDEX "special_communities_blocks_grid_row_header_image_header__idx" ON "special_communities_blocks_grid_row" USING btree ("header_image_asset_id");
  CREATE INDEX "special_communities_blocks_grid_row_background_backgroun_idx" ON "special_communities_blocks_grid_row" USING btree ("background_svg_pattern_id");
  CREATE INDEX "special_communities_blocks_grid_row_background_image_bac_idx" ON "special_communities_blocks_grid_row" USING btree ("background_image_asset_id");
  CREATE UNIQUE INDEX "special_communities_blocks_grid_row_locales_locale_parent_id" ON "special_communities_blocks_grid_row_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "special_communities_blocks_region_map_order_idx" ON "special_communities_blocks_region_map" USING btree ("_order");
  CREATE INDEX "special_communities_blocks_region_map_parent_id_idx" ON "special_communities_blocks_region_map" USING btree ("_parent_id");
  CREATE INDEX "special_communities_blocks_region_map_path_idx" ON "special_communities_blocks_region_map" USING btree ("_path");
  CREATE UNIQUE INDEX "special_communities_blocks_region_map_locales_locale_parent_" ON "special_communities_blocks_region_map_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "special_communities_blocks_community_carousel_order_idx" ON "special_communities_blocks_community_carousel" USING btree ("_order");
  CREATE INDEX "special_communities_blocks_community_carousel_parent_id_idx" ON "special_communities_blocks_community_carousel" USING btree ("_parent_id");
  CREATE INDEX "special_communities_blocks_community_carousel_path_idx" ON "special_communities_blocks_community_carousel" USING btree ("_path");
  CREATE UNIQUE INDEX "special_communities_blocks_community_carousel_locales_locale" ON "special_communities_blocks_community_carousel_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "special_communities_blocks_atlas_embed_order_idx" ON "special_communities_blocks_atlas_embed" USING btree ("_order");
  CREATE INDEX "special_communities_blocks_atlas_embed_parent_id_idx" ON "special_communities_blocks_atlas_embed" USING btree ("_parent_id");
  CREATE INDEX "special_communities_blocks_atlas_embed_path_idx" ON "special_communities_blocks_atlas_embed" USING btree ("_path");
  CREATE UNIQUE INDEX "special_communities_blocks_atlas_embed_locales_locale_parent" ON "special_communities_blocks_atlas_embed_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "special_communities_blocks_cta1_links_order_idx" ON "special_communities_blocks_cta1_links" USING btree ("_order");
  CREATE INDEX "special_communities_blocks_cta1_links_parent_id_idx" ON "special_communities_blocks_cta1_links" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "special_communities_blocks_cta1_links_locales_locale_parent_" ON "special_communities_blocks_cta1_links_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "special_communities_blocks_cta1_order_idx" ON "special_communities_blocks_cta1" USING btree ("_order");
  CREATE INDEX "special_communities_blocks_cta1_parent_id_idx" ON "special_communities_blocks_cta1" USING btree ("_parent_id");
  CREATE INDEX "special_communities_blocks_cta1_path_idx" ON "special_communities_blocks_cta1" USING btree ("_path");
  CREATE INDEX "special_communities_blocks_cta1_background_background_sv_idx" ON "special_communities_blocks_cta1" USING btree ("background_svg_pattern_id");
  CREATE INDEX "special_communities_blocks_cta1_background_image_backgro_idx" ON "special_communities_blocks_cta1" USING btree ("background_image_asset_id");
  CREATE UNIQUE INDEX "special_communities_blocks_cta1_locales_locale_parent_id_uni" ON "special_communities_blocks_cta1_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "special_communities_blocks_submit_story_banner_order_idx" ON "special_communities_blocks_submit_story_banner" USING btree ("_order");
  CREATE INDEX "special_communities_blocks_submit_story_banner_parent_id_idx" ON "special_communities_blocks_submit_story_banner" USING btree ("_parent_id");
  CREATE INDEX "special_communities_blocks_submit_story_banner_path_idx" ON "special_communities_blocks_submit_story_banner" USING btree ("_path");
  CREATE INDEX "special_communities_blocks_submit_story_banner_illustrat_idx" ON "special_communities_blocks_submit_story_banner" USING btree ("illustration_asset_id");
  CREATE UNIQUE INDEX "special_communities_blocks_submit_story_banner_locales_local" ON "special_communities_blocks_submit_story_banner_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "special_communities_blocks_form_newsletter_order_idx" ON "special_communities_blocks_form_newsletter" USING btree ("_order");
  CREATE INDEX "special_communities_blocks_form_newsletter_parent_id_idx" ON "special_communities_blocks_form_newsletter" USING btree ("_parent_id");
  CREATE INDEX "special_communities_blocks_form_newsletter_path_idx" ON "special_communities_blocks_form_newsletter" USING btree ("_path");
  CREATE UNIQUE INDEX "special_communities_blocks_form_newsletter_locales_locale_pa" ON "special_communities_blocks_form_newsletter_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "special_communities_blocks_logo_cloud1_images_order_idx" ON "special_communities_blocks_logo_cloud1_images" USING btree ("_order");
  CREATE INDEX "special_communities_blocks_logo_cloud1_images_parent_id_idx" ON "special_communities_blocks_logo_cloud1_images" USING btree ("_parent_id");
  CREATE INDEX "special_communities_blocks_logo_cloud1_images_asset_idx" ON "special_communities_blocks_logo_cloud1_images" USING btree ("asset_id");
  CREATE UNIQUE INDEX "special_communities_blocks_logo_cloud1_images_locales_locale" ON "special_communities_blocks_logo_cloud1_images_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "special_communities_blocks_logo_cloud1_order_idx" ON "special_communities_blocks_logo_cloud1" USING btree ("_order");
  CREATE INDEX "special_communities_blocks_logo_cloud1_parent_id_idx" ON "special_communities_blocks_logo_cloud1" USING btree ("_parent_id");
  CREATE INDEX "special_communities_blocks_logo_cloud1_path_idx" ON "special_communities_blocks_logo_cloud1" USING btree ("_path");
  CREATE UNIQUE INDEX "special_communities_blocks_logo_cloud1_locales_locale_parent" ON "special_communities_blocks_logo_cloud1_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "special_communities_blocks_carousel2_order_idx" ON "special_communities_blocks_carousel2" USING btree ("_order");
  CREATE INDEX "special_communities_blocks_carousel2_parent_id_idx" ON "special_communities_blocks_carousel2" USING btree ("_parent_id");
  CREATE INDEX "special_communities_blocks_carousel2_path_idx" ON "special_communities_blocks_carousel2" USING btree ("_path");
  CREATE UNIQUE INDEX "special_communities_blocks_carousel2_locales_locale_parent_i" ON "special_communities_blocks_carousel2_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "special_communities_blocks_community_header_2_links_order_idx" ON "special_communities_blocks_community_header_2_links" USING btree ("_order");
  CREATE INDEX "special_communities_blocks_community_header_2_links_parent_id_idx" ON "special_communities_blocks_community_header_2_links" USING btree ("_parent_id");
  CREATE INDEX "special_communities_blocks_community_header_2_links_locale_idx" ON "special_communities_blocks_community_header_2_links" USING btree ("_locale");
  CREATE INDEX "special_communities_blocks_community_header_2_order_idx" ON "special_communities_blocks_community_header_2" USING btree ("_order");
  CREATE INDEX "special_communities_blocks_community_header_2_parent_id_idx" ON "special_communities_blocks_community_header_2" USING btree ("_parent_id");
  CREATE INDEX "special_communities_blocks_community_header_2_path_idx" ON "special_communities_blocks_community_header_2" USING btree ("_path");
  CREATE INDEX "special_communities_blocks_community_header_2_locale_idx" ON "special_communities_blocks_community_header_2" USING btree ("_locale");
  CREATE INDEX "special_communities_blocks_community_header_2_image_imag_idx" ON "special_communities_blocks_community_header_2" USING btree ("image_asset_id");
  CREATE INDEX "special_communities_blocks_hero1_2_links_order_idx" ON "special_communities_blocks_hero1_2_links" USING btree ("_order");
  CREATE INDEX "special_communities_blocks_hero1_2_links_parent_id_idx" ON "special_communities_blocks_hero1_2_links" USING btree ("_parent_id");
  CREATE INDEX "special_communities_blocks_hero1_2_links_locale_idx" ON "special_communities_blocks_hero1_2_links" USING btree ("_locale");
  CREATE INDEX "special_communities_blocks_hero1_2_order_idx" ON "special_communities_blocks_hero1_2" USING btree ("_order");
  CREATE INDEX "special_communities_blocks_hero1_2_parent_id_idx" ON "special_communities_blocks_hero1_2" USING btree ("_parent_id");
  CREATE INDEX "special_communities_blocks_hero1_2_path_idx" ON "special_communities_blocks_hero1_2" USING btree ("_path");
  CREATE INDEX "special_communities_blocks_hero1_2_locale_idx" ON "special_communities_blocks_hero1_2" USING btree ("_locale");
  CREATE INDEX "special_communities_blocks_hero1_2_image_image_asset_idx" ON "special_communities_blocks_hero1_2" USING btree ("image_asset_id");
  CREATE INDEX "special_communities_blocks_hero1_2_background_background_idx" ON "special_communities_blocks_hero1_2" USING btree ("background_svg_pattern_id");
  CREATE INDEX "special_communities_blocks_hero1_2_background_image_back_idx" ON "special_communities_blocks_hero1_2" USING btree ("background_image_asset_id");
  CREATE INDEX "special_communities_blocks_hero2_2_links_order_idx" ON "special_communities_blocks_hero2_2_links" USING btree ("_order");
  CREATE INDEX "special_communities_blocks_hero2_2_links_parent_id_idx" ON "special_communities_blocks_hero2_2_links" USING btree ("_parent_id");
  CREATE INDEX "special_communities_blocks_hero2_2_links_locale_idx" ON "special_communities_blocks_hero2_2_links" USING btree ("_locale");
  CREATE INDEX "special_communities_blocks_hero2_2_order_idx" ON "special_communities_blocks_hero2_2" USING btree ("_order");
  CREATE INDEX "special_communities_blocks_hero2_2_parent_id_idx" ON "special_communities_blocks_hero2_2" USING btree ("_parent_id");
  CREATE INDEX "special_communities_blocks_hero2_2_path_idx" ON "special_communities_blocks_hero2_2" USING btree ("_path");
  CREATE INDEX "special_communities_blocks_hero2_2_locale_idx" ON "special_communities_blocks_hero2_2" USING btree ("_locale");
  CREATE INDEX "special_communities_blocks_hero2_2_background_background_idx" ON "special_communities_blocks_hero2_2" USING btree ("background_svg_pattern_id");
  CREATE INDEX "special_communities_blocks_hero2_2_background_image_back_idx" ON "special_communities_blocks_hero2_2" USING btree ("background_image_asset_id");
  CREATE INDEX "special_communities_blocks_section_header_2_order_idx" ON "special_communities_blocks_section_header_2" USING btree ("_order");
  CREATE INDEX "special_communities_blocks_section_header_2_parent_id_idx" ON "special_communities_blocks_section_header_2" USING btree ("_parent_id");
  CREATE INDEX "special_communities_blocks_section_header_2_path_idx" ON "special_communities_blocks_section_header_2" USING btree ("_path");
  CREATE INDEX "special_communities_blocks_section_header_2_locale_idx" ON "special_communities_blocks_section_header_2" USING btree ("_locale");
  CREATE INDEX "special_communities_blocks_split_content_2_order_idx" ON "special_communities_blocks_split_content_2" USING btree ("_order");
  CREATE INDEX "special_communities_blocks_split_content_2_parent_id_idx" ON "special_communities_blocks_split_content_2" USING btree ("_parent_id");
  CREATE INDEX "special_communities_blocks_split_content_2_path_idx" ON "special_communities_blocks_split_content_2" USING btree ("_path");
  CREATE INDEX "special_communities_blocks_split_content_2_locale_idx" ON "special_communities_blocks_split_content_2" USING btree ("_locale");
  CREATE INDEX "special_communities_blocks_split_image_2_order_idx" ON "special_communities_blocks_split_image_2" USING btree ("_order");
  CREATE INDEX "special_communities_blocks_split_image_2_parent_id_idx" ON "special_communities_blocks_split_image_2" USING btree ("_parent_id");
  CREATE INDEX "special_communities_blocks_split_image_2_path_idx" ON "special_communities_blocks_split_image_2" USING btree ("_path");
  CREATE INDEX "special_communities_blocks_split_image_2_locale_idx" ON "special_communities_blocks_split_image_2" USING btree ("_locale");
  CREATE INDEX "special_communities_blocks_split_image_2_image_image_ass_idx" ON "special_communities_blocks_split_image_2" USING btree ("image_asset_id");
  CREATE INDEX "special_communities_blocks_split_row_2_order_idx" ON "special_communities_blocks_split_row_2" USING btree ("_order");
  CREATE INDEX "special_communities_blocks_split_row_2_parent_id_idx" ON "special_communities_blocks_split_row_2" USING btree ("_parent_id");
  CREATE INDEX "special_communities_blocks_split_row_2_path_idx" ON "special_communities_blocks_split_row_2" USING btree ("_path");
  CREATE INDEX "special_communities_blocks_split_row_2_locale_idx" ON "special_communities_blocks_split_row_2" USING btree ("_locale");
  CREATE INDEX "special_communities_blocks_text_section_2_order_idx" ON "special_communities_blocks_text_section_2" USING btree ("_order");
  CREATE INDEX "special_communities_blocks_text_section_2_parent_id_idx" ON "special_communities_blocks_text_section_2" USING btree ("_parent_id");
  CREATE INDEX "special_communities_blocks_text_section_2_path_idx" ON "special_communities_blocks_text_section_2" USING btree ("_path");
  CREATE INDEX "special_communities_blocks_text_section_2_locale_idx" ON "special_communities_blocks_text_section_2" USING btree ("_locale");
  CREATE INDEX "special_communities_blocks_pictures_2_items_order_idx" ON "special_communities_blocks_pictures_2_items" USING btree ("_order");
  CREATE INDEX "special_communities_blocks_pictures_2_items_parent_id_idx" ON "special_communities_blocks_pictures_2_items" USING btree ("_parent_id");
  CREATE INDEX "special_communities_blocks_pictures_2_items_locale_idx" ON "special_communities_blocks_pictures_2_items" USING btree ("_locale");
  CREATE INDEX "special_communities_blocks_pictures_2_items_image_idx" ON "special_communities_blocks_pictures_2_items" USING btree ("image_id");
  CREATE INDEX "special_communities_blocks_pictures_2_order_idx" ON "special_communities_blocks_pictures_2" USING btree ("_order");
  CREATE INDEX "special_communities_blocks_pictures_2_parent_id_idx" ON "special_communities_blocks_pictures_2" USING btree ("_parent_id");
  CREATE INDEX "special_communities_blocks_pictures_2_path_idx" ON "special_communities_blocks_pictures_2" USING btree ("_path");
  CREATE INDEX "special_communities_blocks_pictures_2_locale_idx" ON "special_communities_blocks_pictures_2" USING btree ("_locale");
  CREATE INDEX "special_communities_blocks_carousel1_2_images_order_idx" ON "special_communities_blocks_carousel1_2_images" USING btree ("_order");
  CREATE INDEX "special_communities_blocks_carousel1_2_images_parent_id_idx" ON "special_communities_blocks_carousel1_2_images" USING btree ("_parent_id");
  CREATE INDEX "special_communities_blocks_carousel1_2_images_locale_idx" ON "special_communities_blocks_carousel1_2_images" USING btree ("_locale");
  CREATE INDEX "special_communities_blocks_carousel1_2_images_asset_idx" ON "special_communities_blocks_carousel1_2_images" USING btree ("asset_id");
  CREATE INDEX "special_communities_blocks_carousel1_2_order_idx" ON "special_communities_blocks_carousel1_2" USING btree ("_order");
  CREATE INDEX "special_communities_blocks_carousel1_2_parent_id_idx" ON "special_communities_blocks_carousel1_2" USING btree ("_parent_id");
  CREATE INDEX "special_communities_blocks_carousel1_2_path_idx" ON "special_communities_blocks_carousel1_2" USING btree ("_path");
  CREATE INDEX "special_communities_blocks_carousel1_2_locale_idx" ON "special_communities_blocks_carousel1_2" USING btree ("_locale");
  CREATE INDEX "special_communities_blocks_carousel1_2_background_backgr_idx" ON "special_communities_blocks_carousel1_2" USING btree ("background_svg_pattern_id");
  CREATE INDEX "special_communities_blocks_carousel1_2_background_image__idx" ON "special_communities_blocks_carousel1_2" USING btree ("background_image_asset_id");
  CREATE INDEX "special_communities_blocks_timeline_row_2_timelines_order_idx" ON "special_communities_blocks_timeline_row_2_timelines" USING btree ("_order");
  CREATE INDEX "special_communities_blocks_timeline_row_2_timelines_parent_id_idx" ON "special_communities_blocks_timeline_row_2_timelines" USING btree ("_parent_id");
  CREATE INDEX "special_communities_blocks_timeline_row_2_timelines_locale_idx" ON "special_communities_blocks_timeline_row_2_timelines" USING btree ("_locale");
  CREATE INDEX "special_communities_blocks_timeline_row_2_order_idx" ON "special_communities_blocks_timeline_row_2" USING btree ("_order");
  CREATE INDEX "special_communities_blocks_timeline_row_2_parent_id_idx" ON "special_communities_blocks_timeline_row_2" USING btree ("_parent_id");
  CREATE INDEX "special_communities_blocks_timeline_row_2_path_idx" ON "special_communities_blocks_timeline_row_2" USING btree ("_path");
  CREATE INDEX "special_communities_blocks_timeline_row_2_locale_idx" ON "special_communities_blocks_timeline_row_2" USING btree ("_locale");
  CREATE INDEX "special_communities_blocks_faqs_2_faqs_order_idx" ON "special_communities_blocks_faqs_2_faqs" USING btree ("_order");
  CREATE INDEX "special_communities_blocks_faqs_2_faqs_parent_id_idx" ON "special_communities_blocks_faqs_2_faqs" USING btree ("_parent_id");
  CREATE INDEX "special_communities_blocks_faqs_2_faqs_locale_idx" ON "special_communities_blocks_faqs_2_faqs" USING btree ("_locale");
  CREATE INDEX "special_communities_blocks_faqs_2_order_idx" ON "special_communities_blocks_faqs_2" USING btree ("_order");
  CREATE INDEX "special_communities_blocks_faqs_2_parent_id_idx" ON "special_communities_blocks_faqs_2" USING btree ("_parent_id");
  CREATE INDEX "special_communities_blocks_faqs_2_path_idx" ON "special_communities_blocks_faqs_2" USING btree ("_path");
  CREATE INDEX "special_communities_blocks_faqs_2_locale_idx" ON "special_communities_blocks_faqs_2" USING btree ("_locale");
  CREATE INDEX "special_communities_blocks_content_feed_2_kinds_order_idx" ON "special_communities_blocks_content_feed_2_kinds" USING btree ("order");
  CREATE INDEX "special_communities_blocks_content_feed_2_kinds_parent_idx" ON "special_communities_blocks_content_feed_2_kinds" USING btree ("parent_id");
  CREATE INDEX "special_communities_blocks_content_feed_2_kinds_locale_idx" ON "special_communities_blocks_content_feed_2_kinds" USING btree ("locale");
  CREATE INDEX "special_communities_blocks_content_feed_2_filters_regions_order_idx" ON "special_communities_blocks_content_feed_2_filters_regions" USING btree ("order");
  CREATE INDEX "special_communities_blocks_content_feed_2_filters_regions_parent_idx" ON "special_communities_blocks_content_feed_2_filters_regions" USING btree ("parent_id");
  CREATE INDEX "special_communities_blocks_content_feed_2_filters_regions_locale_idx" ON "special_communities_blocks_content_feed_2_filters_regions" USING btree ("locale");
  CREATE INDEX "special_communities_blocks_content_feed_2_order_idx" ON "special_communities_blocks_content_feed_2" USING btree ("_order");
  CREATE INDEX "special_communities_blocks_content_feed_2_parent_id_idx" ON "special_communities_blocks_content_feed_2" USING btree ("_parent_id");
  CREATE INDEX "special_communities_blocks_content_feed_2_path_idx" ON "special_communities_blocks_content_feed_2" USING btree ("_path");
  CREATE INDEX "special_communities_blocks_content_feed_2_locale_idx" ON "special_communities_blocks_content_feed_2" USING btree ("_locale");
  CREATE INDEX "special_communities_blocks_key_figures_2_items_order_idx" ON "special_communities_blocks_key_figures_2_items" USING btree ("_order");
  CREATE INDEX "special_communities_blocks_key_figures_2_items_parent_id_idx" ON "special_communities_blocks_key_figures_2_items" USING btree ("_parent_id");
  CREATE INDEX "special_communities_blocks_key_figures_2_items_locale_idx" ON "special_communities_blocks_key_figures_2_items" USING btree ("_locale");
  CREATE INDEX "special_communities_blocks_key_figures_2_order_idx" ON "special_communities_blocks_key_figures_2" USING btree ("_order");
  CREATE INDEX "special_communities_blocks_key_figures_2_parent_id_idx" ON "special_communities_blocks_key_figures_2" USING btree ("_parent_id");
  CREATE INDEX "special_communities_blocks_key_figures_2_path_idx" ON "special_communities_blocks_key_figures_2" USING btree ("_path");
  CREATE INDEX "special_communities_blocks_key_figures_2_locale_idx" ON "special_communities_blocks_key_figures_2" USING btree ("_locale");
  CREATE INDEX "special_communities_blocks_chart_2_annotations_order_idx" ON "special_communities_blocks_chart_2_annotations" USING btree ("_order");
  CREATE INDEX "special_communities_blocks_chart_2_annotations_parent_id_idx" ON "special_communities_blocks_chart_2_annotations" USING btree ("_parent_id");
  CREATE INDEX "special_communities_blocks_chart_2_annotations_locale_idx" ON "special_communities_blocks_chart_2_annotations" USING btree ("_locale");
  CREATE INDEX "special_communities_blocks_chart_2_order_idx" ON "special_communities_blocks_chart_2" USING btree ("_order");
  CREATE INDEX "special_communities_blocks_chart_2_parent_id_idx" ON "special_communities_blocks_chart_2" USING btree ("_parent_id");
  CREATE INDEX "special_communities_blocks_chart_2_path_idx" ON "special_communities_blocks_chart_2" USING btree ("_path");
  CREATE INDEX "special_communities_blocks_chart_2_locale_idx" ON "special_communities_blocks_chart_2" USING btree ("_locale");
  CREATE INDEX "special_communities_blocks_data_table_2_order_idx" ON "special_communities_blocks_data_table_2" USING btree ("_order");
  CREATE INDEX "special_communities_blocks_data_table_2_parent_id_idx" ON "special_communities_blocks_data_table_2" USING btree ("_parent_id");
  CREATE INDEX "special_communities_blocks_data_table_2_path_idx" ON "special_communities_blocks_data_table_2" USING btree ("_path");
  CREATE INDEX "special_communities_blocks_data_table_2_locale_idx" ON "special_communities_blocks_data_table_2" USING btree ("_locale");
  CREATE INDEX "special_communities_blocks_events_calendar_2_order_idx" ON "special_communities_blocks_events_calendar_2" USING btree ("_order");
  CREATE INDEX "special_communities_blocks_events_calendar_2_parent_id_idx" ON "special_communities_blocks_events_calendar_2" USING btree ("_parent_id");
  CREATE INDEX "special_communities_blocks_events_calendar_2_path_idx" ON "special_communities_blocks_events_calendar_2" USING btree ("_path");
  CREATE INDEX "special_communities_blocks_events_calendar_2_locale_idx" ON "special_communities_blocks_events_calendar_2" USING btree ("_locale");
  CREATE INDEX "special_communities_blocks_people_widget_2_order_idx" ON "special_communities_blocks_people_widget_2" USING btree ("_order");
  CREATE INDEX "special_communities_blocks_people_widget_2_parent_id_idx" ON "special_communities_blocks_people_widget_2" USING btree ("_parent_id");
  CREATE INDEX "special_communities_blocks_people_widget_2_path_idx" ON "special_communities_blocks_people_widget_2" USING btree ("_path");
  CREATE INDEX "special_communities_blocks_people_widget_2_locale_idx" ON "special_communities_blocks_people_widget_2" USING btree ("_locale");
  CREATE INDEX "special_communities_blocks_grid_card_2_order_idx" ON "special_communities_blocks_grid_card_2" USING btree ("_order");
  CREATE INDEX "special_communities_blocks_grid_card_2_parent_id_idx" ON "special_communities_blocks_grid_card_2" USING btree ("_parent_id");
  CREATE INDEX "special_communities_blocks_grid_card_2_path_idx" ON "special_communities_blocks_grid_card_2" USING btree ("_path");
  CREATE INDEX "special_communities_blocks_grid_card_2_locale_idx" ON "special_communities_blocks_grid_card_2" USING btree ("_locale");
  CREATE INDEX "special_communities_blocks_grid_card_2_image_image_asset_idx" ON "special_communities_blocks_grid_card_2" USING btree ("image_asset_id");
  CREATE INDEX "special_communities_blocks_grid_agenda_2_order_idx" ON "special_communities_blocks_grid_agenda_2" USING btree ("_order");
  CREATE INDEX "special_communities_blocks_grid_agenda_2_parent_id_idx" ON "special_communities_blocks_grid_agenda_2" USING btree ("_parent_id");
  CREATE INDEX "special_communities_blocks_grid_agenda_2_path_idx" ON "special_communities_blocks_grid_agenda_2" USING btree ("_path");
  CREATE INDEX "special_communities_blocks_grid_agenda_2_locale_idx" ON "special_communities_blocks_grid_agenda_2" USING btree ("_locale");
  CREATE INDEX "special_communities_blocks_grid_agenda_2_agenda_idx" ON "special_communities_blocks_grid_agenda_2" USING btree ("agenda_id");
  CREATE INDEX "special_communities_blocks_grid_news_2_order_idx" ON "special_communities_blocks_grid_news_2" USING btree ("_order");
  CREATE INDEX "special_communities_blocks_grid_news_2_parent_id_idx" ON "special_communities_blocks_grid_news_2" USING btree ("_parent_id");
  CREATE INDEX "special_communities_blocks_grid_news_2_path_idx" ON "special_communities_blocks_grid_news_2" USING btree ("_path");
  CREATE INDEX "special_communities_blocks_grid_news_2_locale_idx" ON "special_communities_blocks_grid_news_2" USING btree ("_locale");
  CREATE INDEX "special_communities_blocks_grid_news_2_news_post_idx" ON "special_communities_blocks_grid_news_2" USING btree ("news_post_id");
  CREATE INDEX "special_communities_blocks_grid_row_2_order_idx" ON "special_communities_blocks_grid_row_2" USING btree ("_order");
  CREATE INDEX "special_communities_blocks_grid_row_2_parent_id_idx" ON "special_communities_blocks_grid_row_2" USING btree ("_parent_id");
  CREATE INDEX "special_communities_blocks_grid_row_2_path_idx" ON "special_communities_blocks_grid_row_2" USING btree ("_path");
  CREATE INDEX "special_communities_blocks_grid_row_2_locale_idx" ON "special_communities_blocks_grid_row_2" USING btree ("_locale");
  CREATE INDEX "special_communities_blocks_grid_row_2_header_image_heade_idx" ON "special_communities_blocks_grid_row_2" USING btree ("header_image_asset_id");
  CREATE INDEX "special_communities_blocks_grid_row_2_background_backgro_idx" ON "special_communities_blocks_grid_row_2" USING btree ("background_svg_pattern_id");
  CREATE INDEX "special_communities_blocks_grid_row_2_background_image_b_idx" ON "special_communities_blocks_grid_row_2" USING btree ("background_image_asset_id");
  CREATE INDEX "special_communities_blocks_region_map_2_order_idx" ON "special_communities_blocks_region_map_2" USING btree ("_order");
  CREATE INDEX "special_communities_blocks_region_map_2_parent_id_idx" ON "special_communities_blocks_region_map_2" USING btree ("_parent_id");
  CREATE INDEX "special_communities_blocks_region_map_2_path_idx" ON "special_communities_blocks_region_map_2" USING btree ("_path");
  CREATE INDEX "special_communities_blocks_region_map_2_locale_idx" ON "special_communities_blocks_region_map_2" USING btree ("_locale");
  CREATE INDEX "special_communities_blocks_community_carousel_2_order_idx" ON "special_communities_blocks_community_carousel_2" USING btree ("_order");
  CREATE INDEX "special_communities_blocks_community_carousel_2_parent_id_idx" ON "special_communities_blocks_community_carousel_2" USING btree ("_parent_id");
  CREATE INDEX "special_communities_blocks_community_carousel_2_path_idx" ON "special_communities_blocks_community_carousel_2" USING btree ("_path");
  CREATE INDEX "special_communities_blocks_community_carousel_2_locale_idx" ON "special_communities_blocks_community_carousel_2" USING btree ("_locale");
  CREATE INDEX "special_communities_blocks_atlas_embed_2_order_idx" ON "special_communities_blocks_atlas_embed_2" USING btree ("_order");
  CREATE INDEX "special_communities_blocks_atlas_embed_2_parent_id_idx" ON "special_communities_blocks_atlas_embed_2" USING btree ("_parent_id");
  CREATE INDEX "special_communities_blocks_atlas_embed_2_path_idx" ON "special_communities_blocks_atlas_embed_2" USING btree ("_path");
  CREATE INDEX "special_communities_blocks_atlas_embed_2_locale_idx" ON "special_communities_blocks_atlas_embed_2" USING btree ("_locale");
  CREATE INDEX "special_communities_blocks_cta1_2_links_order_idx" ON "special_communities_blocks_cta1_2_links" USING btree ("_order");
  CREATE INDEX "special_communities_blocks_cta1_2_links_parent_id_idx" ON "special_communities_blocks_cta1_2_links" USING btree ("_parent_id");
  CREATE INDEX "special_communities_blocks_cta1_2_links_locale_idx" ON "special_communities_blocks_cta1_2_links" USING btree ("_locale");
  CREATE INDEX "special_communities_blocks_cta1_2_order_idx" ON "special_communities_blocks_cta1_2" USING btree ("_order");
  CREATE INDEX "special_communities_blocks_cta1_2_parent_id_idx" ON "special_communities_blocks_cta1_2" USING btree ("_parent_id");
  CREATE INDEX "special_communities_blocks_cta1_2_path_idx" ON "special_communities_blocks_cta1_2" USING btree ("_path");
  CREATE INDEX "special_communities_blocks_cta1_2_locale_idx" ON "special_communities_blocks_cta1_2" USING btree ("_locale");
  CREATE INDEX "special_communities_blocks_cta1_2_background_background__idx" ON "special_communities_blocks_cta1_2" USING btree ("background_svg_pattern_id");
  CREATE INDEX "special_communities_blocks_cta1_2_background_image_backg_idx" ON "special_communities_blocks_cta1_2" USING btree ("background_image_asset_id");
  CREATE INDEX "special_communities_blocks_submit_story_banner_2_order_idx" ON "special_communities_blocks_submit_story_banner_2" USING btree ("_order");
  CREATE INDEX "special_communities_blocks_submit_story_banner_2_parent_id_idx" ON "special_communities_blocks_submit_story_banner_2" USING btree ("_parent_id");
  CREATE INDEX "special_communities_blocks_submit_story_banner_2_path_idx" ON "special_communities_blocks_submit_story_banner_2" USING btree ("_path");
  CREATE INDEX "special_communities_blocks_submit_story_banner_2_locale_idx" ON "special_communities_blocks_submit_story_banner_2" USING btree ("_locale");
  CREATE INDEX "special_communities_blocks_submit_story_banner_2_illustr_idx" ON "special_communities_blocks_submit_story_banner_2" USING btree ("illustration_asset_id");
  CREATE INDEX "special_communities_blocks_form_newsletter_2_order_idx" ON "special_communities_blocks_form_newsletter_2" USING btree ("_order");
  CREATE INDEX "special_communities_blocks_form_newsletter_2_parent_id_idx" ON "special_communities_blocks_form_newsletter_2" USING btree ("_parent_id");
  CREATE INDEX "special_communities_blocks_form_newsletter_2_path_idx" ON "special_communities_blocks_form_newsletter_2" USING btree ("_path");
  CREATE INDEX "special_communities_blocks_form_newsletter_2_locale_idx" ON "special_communities_blocks_form_newsletter_2" USING btree ("_locale");
  CREATE INDEX "special_communities_blocks_logo_cloud1_2_images_order_idx" ON "special_communities_blocks_logo_cloud1_2_images" USING btree ("_order");
  CREATE INDEX "special_communities_blocks_logo_cloud1_2_images_parent_id_idx" ON "special_communities_blocks_logo_cloud1_2_images" USING btree ("_parent_id");
  CREATE INDEX "special_communities_blocks_logo_cloud1_2_images_locale_idx" ON "special_communities_blocks_logo_cloud1_2_images" USING btree ("_locale");
  CREATE INDEX "special_communities_blocks_logo_cloud1_2_images_asset_idx" ON "special_communities_blocks_logo_cloud1_2_images" USING btree ("asset_id");
  CREATE INDEX "special_communities_blocks_logo_cloud1_2_order_idx" ON "special_communities_blocks_logo_cloud1_2" USING btree ("_order");
  CREATE INDEX "special_communities_blocks_logo_cloud1_2_parent_id_idx" ON "special_communities_blocks_logo_cloud1_2" USING btree ("_parent_id");
  CREATE INDEX "special_communities_blocks_logo_cloud1_2_path_idx" ON "special_communities_blocks_logo_cloud1_2" USING btree ("_path");
  CREATE INDEX "special_communities_blocks_logo_cloud1_2_locale_idx" ON "special_communities_blocks_logo_cloud1_2" USING btree ("_locale");
  CREATE INDEX "special_communities_blocks_carousel2_2_order_idx" ON "special_communities_blocks_carousel2_2" USING btree ("_order");
  CREATE INDEX "special_communities_blocks_carousel2_2_parent_id_idx" ON "special_communities_blocks_carousel2_2" USING btree ("_parent_id");
  CREATE INDEX "special_communities_blocks_carousel2_2_path_idx" ON "special_communities_blocks_carousel2_2" USING btree ("_path");
  CREATE INDEX "special_communities_blocks_carousel2_2_locale_idx" ON "special_communities_blocks_carousel2_2" USING btree ("_locale");
  CREATE UNIQUE INDEX "special_communities_slug_idx" ON "special_communities" USING btree ("slug");
  CREATE INDEX "special_communities_card_image_card_image_asset_idx" ON "special_communities" USING btree ("card_image_asset_id");
  CREATE INDEX "special_communities_og_image_og_image_asset_idx" ON "special_communities" USING btree ("og_image_asset_id");
  CREATE INDEX "special_communities_updated_at_idx" ON "special_communities" USING btree ("updated_at");
  CREATE INDEX "special_communities_created_at_idx" ON "special_communities" USING btree ("created_at");
  CREATE INDEX "special_communities__status_idx" ON "special_communities" USING btree ("_status");
  CREATE UNIQUE INDEX "special_communities_locales_locale_parent_id_unique" ON "special_communities_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "special_communities_rels_order_idx" ON "special_communities_rels" USING btree ("order");
  CREATE INDEX "special_communities_rels_parent_idx" ON "special_communities_rels" USING btree ("parent_id");
  CREATE INDEX "special_communities_rels_path_idx" ON "special_communities_rels" USING btree ("path");
  CREATE INDEX "special_communities_rels_locale_idx" ON "special_communities_rels" USING btree ("locale");
  CREATE INDEX "special_communities_rels_tags_id_idx" ON "special_communities_rels" USING btree ("tags_id","locale");
  CREATE INDEX "special_communities_rels_case_studies_id_idx" ON "special_communities_rels" USING btree ("case_studies_id","locale");
  CREATE INDEX "special_communities_rels_news_posts_id_idx" ON "special_communities_rels" USING btree ("news_posts_id","locale");
  CREATE INDEX "special_communities_rels_events_id_idx" ON "special_communities_rels" USING btree ("events_id","locale");
  CREATE INDEX "special_communities_rels_lived_experiences_id_idx" ON "special_communities_rels" USING btree ("lived_experiences_id","locale");
  CREATE INDEX "special_communities_rels_research_outputs_id_idx" ON "special_communities_rels" USING btree ("research_outputs_id","locale");
  CREATE INDEX "special_communities_rels_agendas_id_idx" ON "special_communities_rels" USING btree ("agendas_id","locale");
  CREATE INDEX "special_communities_rels_regional_communities_id_idx" ON "special_communities_rels" USING btree ("regional_communities_id","locale");
  CREATE INDEX "special_communities_rels_organizations_id_idx" ON "special_communities_rels" USING btree ("organizations_id","locale");
  CREATE INDEX "special_communities_rels_testimonials_id_idx" ON "special_communities_rels" USING btree ("testimonials_id","locale");
  CREATE INDEX "_special_communities_v_blocks_community_header_links_order_idx" ON "_special_communities_v_blocks_community_header_links" USING btree ("_order");
  CREATE INDEX "_special_communities_v_blocks_community_header_links_parent_id_idx" ON "_special_communities_v_blocks_community_header_links" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_special_communities_v_blocks_community_header_links_local_1" ON "_special_communities_v_blocks_community_header_links_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_special_communities_v_blocks_community_header_order_idx" ON "_special_communities_v_blocks_community_header" USING btree ("_order");
  CREATE INDEX "_special_communities_v_blocks_community_header_parent_id_idx" ON "_special_communities_v_blocks_community_header" USING btree ("_parent_id");
  CREATE INDEX "_special_communities_v_blocks_community_header_path_idx" ON "_special_communities_v_blocks_community_header" USING btree ("_path");
  CREATE INDEX "_special_communities_v_blocks_community_header_image_ima_idx" ON "_special_communities_v_blocks_community_header" USING btree ("image_asset_id");
  CREATE UNIQUE INDEX "_special_communities_v_blocks_community_header_locales_local" ON "_special_communities_v_blocks_community_header_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_special_communities_v_blocks_hero1_links_order_idx" ON "_special_communities_v_blocks_hero1_links" USING btree ("_order");
  CREATE INDEX "_special_communities_v_blocks_hero1_links_parent_id_idx" ON "_special_communities_v_blocks_hero1_links" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_special_communities_v_blocks_hero1_links_locales_locale_par" ON "_special_communities_v_blocks_hero1_links_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_special_communities_v_blocks_hero1_order_idx" ON "_special_communities_v_blocks_hero1" USING btree ("_order");
  CREATE INDEX "_special_communities_v_blocks_hero1_parent_id_idx" ON "_special_communities_v_blocks_hero1" USING btree ("_parent_id");
  CREATE INDEX "_special_communities_v_blocks_hero1_path_idx" ON "_special_communities_v_blocks_hero1" USING btree ("_path");
  CREATE INDEX "_special_communities_v_blocks_hero1_image_image_asset_idx" ON "_special_communities_v_blocks_hero1" USING btree ("image_asset_id");
  CREATE INDEX "_special_communities_v_blocks_hero1_background_backgroun_idx" ON "_special_communities_v_blocks_hero1" USING btree ("background_svg_pattern_id");
  CREATE INDEX "_special_communities_v_blocks_hero1_background_image_bac_idx" ON "_special_communities_v_blocks_hero1" USING btree ("background_image_asset_id");
  CREATE UNIQUE INDEX "_special_communities_v_blocks_hero1_locales_locale_parent_id" ON "_special_communities_v_blocks_hero1_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_special_communities_v_blocks_hero2_links_order_idx" ON "_special_communities_v_blocks_hero2_links" USING btree ("_order");
  CREATE INDEX "_special_communities_v_blocks_hero2_links_parent_id_idx" ON "_special_communities_v_blocks_hero2_links" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_special_communities_v_blocks_hero2_links_locales_locale_par" ON "_special_communities_v_blocks_hero2_links_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_special_communities_v_blocks_hero2_order_idx" ON "_special_communities_v_blocks_hero2" USING btree ("_order");
  CREATE INDEX "_special_communities_v_blocks_hero2_parent_id_idx" ON "_special_communities_v_blocks_hero2" USING btree ("_parent_id");
  CREATE INDEX "_special_communities_v_blocks_hero2_path_idx" ON "_special_communities_v_blocks_hero2" USING btree ("_path");
  CREATE INDEX "_special_communities_v_blocks_hero2_background_backgroun_idx" ON "_special_communities_v_blocks_hero2" USING btree ("background_svg_pattern_id");
  CREATE INDEX "_special_communities_v_blocks_hero2_background_image_bac_idx" ON "_special_communities_v_blocks_hero2" USING btree ("background_image_asset_id");
  CREATE UNIQUE INDEX "_special_communities_v_blocks_hero2_locales_locale_parent_id" ON "_special_communities_v_blocks_hero2_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_special_communities_v_blocks_section_header_order_idx" ON "_special_communities_v_blocks_section_header" USING btree ("_order");
  CREATE INDEX "_special_communities_v_blocks_section_header_parent_id_idx" ON "_special_communities_v_blocks_section_header" USING btree ("_parent_id");
  CREATE INDEX "_special_communities_v_blocks_section_header_path_idx" ON "_special_communities_v_blocks_section_header" USING btree ("_path");
  CREATE UNIQUE INDEX "_special_communities_v_blocks_section_header_locales_locale_" ON "_special_communities_v_blocks_section_header_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_special_communities_v_blocks_split_content_order_idx" ON "_special_communities_v_blocks_split_content" USING btree ("_order");
  CREATE INDEX "_special_communities_v_blocks_split_content_parent_id_idx" ON "_special_communities_v_blocks_split_content" USING btree ("_parent_id");
  CREATE INDEX "_special_communities_v_blocks_split_content_path_idx" ON "_special_communities_v_blocks_split_content" USING btree ("_path");
  CREATE UNIQUE INDEX "_special_communities_v_blocks_split_content_locales_locale_p" ON "_special_communities_v_blocks_split_content_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_special_communities_v_blocks_split_image_order_idx" ON "_special_communities_v_blocks_split_image" USING btree ("_order");
  CREATE INDEX "_special_communities_v_blocks_split_image_parent_id_idx" ON "_special_communities_v_blocks_split_image" USING btree ("_parent_id");
  CREATE INDEX "_special_communities_v_blocks_split_image_path_idx" ON "_special_communities_v_blocks_split_image" USING btree ("_path");
  CREATE INDEX "_special_communities_v_blocks_split_image_image_image_as_idx" ON "_special_communities_v_blocks_split_image" USING btree ("image_asset_id");
  CREATE UNIQUE INDEX "_special_communities_v_blocks_split_image_locales_locale_par" ON "_special_communities_v_blocks_split_image_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_special_communities_v_blocks_split_row_order_idx" ON "_special_communities_v_blocks_split_row" USING btree ("_order");
  CREATE INDEX "_special_communities_v_blocks_split_row_parent_id_idx" ON "_special_communities_v_blocks_split_row" USING btree ("_parent_id");
  CREATE INDEX "_special_communities_v_blocks_split_row_path_idx" ON "_special_communities_v_blocks_split_row" USING btree ("_path");
  CREATE UNIQUE INDEX "_special_communities_v_blocks_split_row_locales_locale_paren" ON "_special_communities_v_blocks_split_row_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_special_communities_v_blocks_text_section_order_idx" ON "_special_communities_v_blocks_text_section" USING btree ("_order");
  CREATE INDEX "_special_communities_v_blocks_text_section_parent_id_idx" ON "_special_communities_v_blocks_text_section" USING btree ("_parent_id");
  CREATE INDEX "_special_communities_v_blocks_text_section_path_idx" ON "_special_communities_v_blocks_text_section" USING btree ("_path");
  CREATE UNIQUE INDEX "_special_communities_v_blocks_text_section_locales_locale_pa" ON "_special_communities_v_blocks_text_section_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_special_communities_v_blocks_pictures_items_order_idx" ON "_special_communities_v_blocks_pictures_items" USING btree ("_order");
  CREATE INDEX "_special_communities_v_blocks_pictures_items_parent_id_idx" ON "_special_communities_v_blocks_pictures_items" USING btree ("_parent_id");
  CREATE INDEX "_special_communities_v_blocks_pictures_items_image_idx" ON "_special_communities_v_blocks_pictures_items" USING btree ("image_id");
  CREATE UNIQUE INDEX "_special_communities_v_blocks_pictures_items_locales_locale_" ON "_special_communities_v_blocks_pictures_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_special_communities_v_blocks_pictures_order_idx" ON "_special_communities_v_blocks_pictures" USING btree ("_order");
  CREATE INDEX "_special_communities_v_blocks_pictures_parent_id_idx" ON "_special_communities_v_blocks_pictures" USING btree ("_parent_id");
  CREATE INDEX "_special_communities_v_blocks_pictures_path_idx" ON "_special_communities_v_blocks_pictures" USING btree ("_path");
  CREATE UNIQUE INDEX "_special_communities_v_blocks_pictures_locales_locale_parent" ON "_special_communities_v_blocks_pictures_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_special_communities_v_blocks_carousel1_images_order_idx" ON "_special_communities_v_blocks_carousel1_images" USING btree ("_order");
  CREATE INDEX "_special_communities_v_blocks_carousel1_images_parent_id_idx" ON "_special_communities_v_blocks_carousel1_images" USING btree ("_parent_id");
  CREATE INDEX "_special_communities_v_blocks_carousel1_images_asset_idx" ON "_special_communities_v_blocks_carousel1_images" USING btree ("asset_id");
  CREATE UNIQUE INDEX "_special_communities_v_blocks_carousel1_images_locales_local" ON "_special_communities_v_blocks_carousel1_images_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_special_communities_v_blocks_carousel1_order_idx" ON "_special_communities_v_blocks_carousel1" USING btree ("_order");
  CREATE INDEX "_special_communities_v_blocks_carousel1_parent_id_idx" ON "_special_communities_v_blocks_carousel1" USING btree ("_parent_id");
  CREATE INDEX "_special_communities_v_blocks_carousel1_path_idx" ON "_special_communities_v_blocks_carousel1" USING btree ("_path");
  CREATE INDEX "_special_communities_v_blocks_carousel1_background_backg_idx" ON "_special_communities_v_blocks_carousel1" USING btree ("background_svg_pattern_id");
  CREATE INDEX "_special_communities_v_blocks_carousel1_background_image_idx" ON "_special_communities_v_blocks_carousel1" USING btree ("background_image_asset_id");
  CREATE UNIQUE INDEX "_special_communities_v_blocks_carousel1_locales_locale_paren" ON "_special_communities_v_blocks_carousel1_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_special_communities_v_blocks_timeline_row_timelines_order_idx" ON "_special_communities_v_blocks_timeline_row_timelines" USING btree ("_order");
  CREATE INDEX "_special_communities_v_blocks_timeline_row_timelines_parent_id_idx" ON "_special_communities_v_blocks_timeline_row_timelines" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_special_communities_v_blocks_timeline_row_timelines_local_1" ON "_special_communities_v_blocks_timeline_row_timelines_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_special_communities_v_blocks_timeline_row_order_idx" ON "_special_communities_v_blocks_timeline_row" USING btree ("_order");
  CREATE INDEX "_special_communities_v_blocks_timeline_row_parent_id_idx" ON "_special_communities_v_blocks_timeline_row" USING btree ("_parent_id");
  CREATE INDEX "_special_communities_v_blocks_timeline_row_path_idx" ON "_special_communities_v_blocks_timeline_row" USING btree ("_path");
  CREATE UNIQUE INDEX "_special_communities_v_blocks_timeline_row_locales_locale_pa" ON "_special_communities_v_blocks_timeline_row_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_special_communities_v_blocks_faqs_faqs_order_idx" ON "_special_communities_v_blocks_faqs_faqs" USING btree ("_order");
  CREATE INDEX "_special_communities_v_blocks_faqs_faqs_parent_id_idx" ON "_special_communities_v_blocks_faqs_faqs" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_special_communities_v_blocks_faqs_faqs_locales_locale_paren" ON "_special_communities_v_blocks_faqs_faqs_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_special_communities_v_blocks_faqs_order_idx" ON "_special_communities_v_blocks_faqs" USING btree ("_order");
  CREATE INDEX "_special_communities_v_blocks_faqs_parent_id_idx" ON "_special_communities_v_blocks_faqs" USING btree ("_parent_id");
  CREATE INDEX "_special_communities_v_blocks_faqs_path_idx" ON "_special_communities_v_blocks_faqs" USING btree ("_path");
  CREATE UNIQUE INDEX "_special_communities_v_blocks_faqs_locales_locale_parent_id_" ON "_special_communities_v_blocks_faqs_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_special_communities_v_blocks_content_feed_kinds_order_idx" ON "_special_communities_v_blocks_content_feed_kinds" USING btree ("order");
  CREATE INDEX "_special_communities_v_blocks_content_feed_kinds_parent_idx" ON "_special_communities_v_blocks_content_feed_kinds" USING btree ("parent_id");
  CREATE INDEX "_special_communities_v_blocks_content_feed_filters_regions_order_idx" ON "_special_communities_v_blocks_content_feed_filters_regions" USING btree ("order");
  CREATE INDEX "_special_communities_v_blocks_content_feed_filters_regions_parent_idx" ON "_special_communities_v_blocks_content_feed_filters_regions" USING btree ("parent_id");
  CREATE INDEX "_special_communities_v_blocks_content_feed_order_idx" ON "_special_communities_v_blocks_content_feed" USING btree ("_order");
  CREATE INDEX "_special_communities_v_blocks_content_feed_parent_id_idx" ON "_special_communities_v_blocks_content_feed" USING btree ("_parent_id");
  CREATE INDEX "_special_communities_v_blocks_content_feed_path_idx" ON "_special_communities_v_blocks_content_feed" USING btree ("_path");
  CREATE UNIQUE INDEX "_special_communities_v_blocks_content_feed_locales_locale_pa" ON "_special_communities_v_blocks_content_feed_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_special_communities_v_blocks_key_figures_items_order_idx" ON "_special_communities_v_blocks_key_figures_items" USING btree ("_order");
  CREATE INDEX "_special_communities_v_blocks_key_figures_items_parent_id_idx" ON "_special_communities_v_blocks_key_figures_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_special_communities_v_blocks_key_figures_items_locales_loca" ON "_special_communities_v_blocks_key_figures_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_special_communities_v_blocks_key_figures_order_idx" ON "_special_communities_v_blocks_key_figures" USING btree ("_order");
  CREATE INDEX "_special_communities_v_blocks_key_figures_parent_id_idx" ON "_special_communities_v_blocks_key_figures" USING btree ("_parent_id");
  CREATE INDEX "_special_communities_v_blocks_key_figures_path_idx" ON "_special_communities_v_blocks_key_figures" USING btree ("_path");
  CREATE UNIQUE INDEX "_special_communities_v_blocks_key_figures_locales_locale_par" ON "_special_communities_v_blocks_key_figures_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_special_communities_v_blocks_chart_annotations_order_idx" ON "_special_communities_v_blocks_chart_annotations" USING btree ("_order");
  CREATE INDEX "_special_communities_v_blocks_chart_annotations_parent_id_idx" ON "_special_communities_v_blocks_chart_annotations" USING btree ("_parent_id");
  CREATE INDEX "_special_communities_v_blocks_chart_order_idx" ON "_special_communities_v_blocks_chart" USING btree ("_order");
  CREATE INDEX "_special_communities_v_blocks_chart_parent_id_idx" ON "_special_communities_v_blocks_chart" USING btree ("_parent_id");
  CREATE INDEX "_special_communities_v_blocks_chart_path_idx" ON "_special_communities_v_blocks_chart" USING btree ("_path");
  CREATE UNIQUE INDEX "_special_communities_v_blocks_chart_locales_locale_parent_id" ON "_special_communities_v_blocks_chart_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_special_communities_v_blocks_data_table_order_idx" ON "_special_communities_v_blocks_data_table" USING btree ("_order");
  CREATE INDEX "_special_communities_v_blocks_data_table_parent_id_idx" ON "_special_communities_v_blocks_data_table" USING btree ("_parent_id");
  CREATE INDEX "_special_communities_v_blocks_data_table_path_idx" ON "_special_communities_v_blocks_data_table" USING btree ("_path");
  CREATE UNIQUE INDEX "_special_communities_v_blocks_data_table_locales_locale_pare" ON "_special_communities_v_blocks_data_table_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_special_communities_v_blocks_events_calendar_order_idx" ON "_special_communities_v_blocks_events_calendar" USING btree ("_order");
  CREATE INDEX "_special_communities_v_blocks_events_calendar_parent_id_idx" ON "_special_communities_v_blocks_events_calendar" USING btree ("_parent_id");
  CREATE INDEX "_special_communities_v_blocks_events_calendar_path_idx" ON "_special_communities_v_blocks_events_calendar" USING btree ("_path");
  CREATE UNIQUE INDEX "_special_communities_v_blocks_events_calendar_locales_locale" ON "_special_communities_v_blocks_events_calendar_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_special_communities_v_blocks_people_widget_order_idx" ON "_special_communities_v_blocks_people_widget" USING btree ("_order");
  CREATE INDEX "_special_communities_v_blocks_people_widget_parent_id_idx" ON "_special_communities_v_blocks_people_widget" USING btree ("_parent_id");
  CREATE INDEX "_special_communities_v_blocks_people_widget_path_idx" ON "_special_communities_v_blocks_people_widget" USING btree ("_path");
  CREATE UNIQUE INDEX "_special_communities_v_blocks_people_widget_locales_locale_p" ON "_special_communities_v_blocks_people_widget_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_special_communities_v_blocks_grid_card_order_idx" ON "_special_communities_v_blocks_grid_card" USING btree ("_order");
  CREATE INDEX "_special_communities_v_blocks_grid_card_parent_id_idx" ON "_special_communities_v_blocks_grid_card" USING btree ("_parent_id");
  CREATE INDEX "_special_communities_v_blocks_grid_card_path_idx" ON "_special_communities_v_blocks_grid_card" USING btree ("_path");
  CREATE INDEX "_special_communities_v_blocks_grid_card_image_image_asse_idx" ON "_special_communities_v_blocks_grid_card" USING btree ("image_asset_id");
  CREATE UNIQUE INDEX "_special_communities_v_blocks_grid_card_locales_locale_paren" ON "_special_communities_v_blocks_grid_card_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_special_communities_v_blocks_grid_agenda_order_idx" ON "_special_communities_v_blocks_grid_agenda" USING btree ("_order");
  CREATE INDEX "_special_communities_v_blocks_grid_agenda_parent_id_idx" ON "_special_communities_v_blocks_grid_agenda" USING btree ("_parent_id");
  CREATE INDEX "_special_communities_v_blocks_grid_agenda_path_idx" ON "_special_communities_v_blocks_grid_agenda" USING btree ("_path");
  CREATE INDEX "_special_communities_v_blocks_grid_agenda_agenda_idx" ON "_special_communities_v_blocks_grid_agenda" USING btree ("agenda_id");
  CREATE INDEX "_special_communities_v_blocks_grid_news_order_idx" ON "_special_communities_v_blocks_grid_news" USING btree ("_order");
  CREATE INDEX "_special_communities_v_blocks_grid_news_parent_id_idx" ON "_special_communities_v_blocks_grid_news" USING btree ("_parent_id");
  CREATE INDEX "_special_communities_v_blocks_grid_news_path_idx" ON "_special_communities_v_blocks_grid_news" USING btree ("_path");
  CREATE INDEX "_special_communities_v_blocks_grid_news_news_post_idx" ON "_special_communities_v_blocks_grid_news" USING btree ("news_post_id");
  CREATE UNIQUE INDEX "_special_communities_v_blocks_grid_news_locales_locale_paren" ON "_special_communities_v_blocks_grid_news_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_special_communities_v_blocks_grid_row_order_idx" ON "_special_communities_v_blocks_grid_row" USING btree ("_order");
  CREATE INDEX "_special_communities_v_blocks_grid_row_parent_id_idx" ON "_special_communities_v_blocks_grid_row" USING btree ("_parent_id");
  CREATE INDEX "_special_communities_v_blocks_grid_row_path_idx" ON "_special_communities_v_blocks_grid_row" USING btree ("_path");
  CREATE INDEX "_special_communities_v_blocks_grid_row_header_image_head_idx" ON "_special_communities_v_blocks_grid_row" USING btree ("header_image_asset_id");
  CREATE INDEX "_special_communities_v_blocks_grid_row_background_backgr_idx" ON "_special_communities_v_blocks_grid_row" USING btree ("background_svg_pattern_id");
  CREATE INDEX "_special_communities_v_blocks_grid_row_background_image__idx" ON "_special_communities_v_blocks_grid_row" USING btree ("background_image_asset_id");
  CREATE UNIQUE INDEX "_special_communities_v_blocks_grid_row_locales_locale_parent" ON "_special_communities_v_blocks_grid_row_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_special_communities_v_blocks_region_map_order_idx" ON "_special_communities_v_blocks_region_map" USING btree ("_order");
  CREATE INDEX "_special_communities_v_blocks_region_map_parent_id_idx" ON "_special_communities_v_blocks_region_map" USING btree ("_parent_id");
  CREATE INDEX "_special_communities_v_blocks_region_map_path_idx" ON "_special_communities_v_blocks_region_map" USING btree ("_path");
  CREATE UNIQUE INDEX "_special_communities_v_blocks_region_map_locales_locale_pare" ON "_special_communities_v_blocks_region_map_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_special_communities_v_blocks_community_carousel_order_idx" ON "_special_communities_v_blocks_community_carousel" USING btree ("_order");
  CREATE INDEX "_special_communities_v_blocks_community_carousel_parent_id_idx" ON "_special_communities_v_blocks_community_carousel" USING btree ("_parent_id");
  CREATE INDEX "_special_communities_v_blocks_community_carousel_path_idx" ON "_special_communities_v_blocks_community_carousel" USING btree ("_path");
  CREATE UNIQUE INDEX "_special_communities_v_blocks_community_carousel_locales_loc" ON "_special_communities_v_blocks_community_carousel_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_special_communities_v_blocks_atlas_embed_order_idx" ON "_special_communities_v_blocks_atlas_embed" USING btree ("_order");
  CREATE INDEX "_special_communities_v_blocks_atlas_embed_parent_id_idx" ON "_special_communities_v_blocks_atlas_embed" USING btree ("_parent_id");
  CREATE INDEX "_special_communities_v_blocks_atlas_embed_path_idx" ON "_special_communities_v_blocks_atlas_embed" USING btree ("_path");
  CREATE UNIQUE INDEX "_special_communities_v_blocks_atlas_embed_locales_locale_par" ON "_special_communities_v_blocks_atlas_embed_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_special_communities_v_blocks_cta1_links_order_idx" ON "_special_communities_v_blocks_cta1_links" USING btree ("_order");
  CREATE INDEX "_special_communities_v_blocks_cta1_links_parent_id_idx" ON "_special_communities_v_blocks_cta1_links" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_special_communities_v_blocks_cta1_links_locales_locale_pare" ON "_special_communities_v_blocks_cta1_links_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_special_communities_v_blocks_cta1_order_idx" ON "_special_communities_v_blocks_cta1" USING btree ("_order");
  CREATE INDEX "_special_communities_v_blocks_cta1_parent_id_idx" ON "_special_communities_v_blocks_cta1" USING btree ("_parent_id");
  CREATE INDEX "_special_communities_v_blocks_cta1_path_idx" ON "_special_communities_v_blocks_cta1" USING btree ("_path");
  CREATE INDEX "_special_communities_v_blocks_cta1_background_background_idx" ON "_special_communities_v_blocks_cta1" USING btree ("background_svg_pattern_id");
  CREATE INDEX "_special_communities_v_blocks_cta1_background_image_back_idx" ON "_special_communities_v_blocks_cta1" USING btree ("background_image_asset_id");
  CREATE UNIQUE INDEX "_special_communities_v_blocks_cta1_locales_locale_parent_id_" ON "_special_communities_v_blocks_cta1_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_special_communities_v_blocks_submit_story_banner_order_idx" ON "_special_communities_v_blocks_submit_story_banner" USING btree ("_order");
  CREATE INDEX "_special_communities_v_blocks_submit_story_banner_parent_id_idx" ON "_special_communities_v_blocks_submit_story_banner" USING btree ("_parent_id");
  CREATE INDEX "_special_communities_v_blocks_submit_story_banner_path_idx" ON "_special_communities_v_blocks_submit_story_banner" USING btree ("_path");
  CREATE INDEX "_special_communities_v_blocks_submit_story_banner_illust_idx" ON "_special_communities_v_blocks_submit_story_banner" USING btree ("illustration_asset_id");
  CREATE UNIQUE INDEX "_special_communities_v_blocks_submit_story_banner_locales_lo" ON "_special_communities_v_blocks_submit_story_banner_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_special_communities_v_blocks_form_newsletter_order_idx" ON "_special_communities_v_blocks_form_newsletter" USING btree ("_order");
  CREATE INDEX "_special_communities_v_blocks_form_newsletter_parent_id_idx" ON "_special_communities_v_blocks_form_newsletter" USING btree ("_parent_id");
  CREATE INDEX "_special_communities_v_blocks_form_newsletter_path_idx" ON "_special_communities_v_blocks_form_newsletter" USING btree ("_path");
  CREATE UNIQUE INDEX "_special_communities_v_blocks_form_newsletter_locales_locale" ON "_special_communities_v_blocks_form_newsletter_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_special_communities_v_blocks_logo_cloud1_images_order_idx" ON "_special_communities_v_blocks_logo_cloud1_images" USING btree ("_order");
  CREATE INDEX "_special_communities_v_blocks_logo_cloud1_images_parent_id_idx" ON "_special_communities_v_blocks_logo_cloud1_images" USING btree ("_parent_id");
  CREATE INDEX "_special_communities_v_blocks_logo_cloud1_images_asset_idx" ON "_special_communities_v_blocks_logo_cloud1_images" USING btree ("asset_id");
  CREATE UNIQUE INDEX "_special_communities_v_blocks_logo_cloud1_images_locales_loc" ON "_special_communities_v_blocks_logo_cloud1_images_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_special_communities_v_blocks_logo_cloud1_order_idx" ON "_special_communities_v_blocks_logo_cloud1" USING btree ("_order");
  CREATE INDEX "_special_communities_v_blocks_logo_cloud1_parent_id_idx" ON "_special_communities_v_blocks_logo_cloud1" USING btree ("_parent_id");
  CREATE INDEX "_special_communities_v_blocks_logo_cloud1_path_idx" ON "_special_communities_v_blocks_logo_cloud1" USING btree ("_path");
  CREATE UNIQUE INDEX "_special_communities_v_blocks_logo_cloud1_locales_locale_par" ON "_special_communities_v_blocks_logo_cloud1_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_special_communities_v_blocks_carousel2_order_idx" ON "_special_communities_v_blocks_carousel2" USING btree ("_order");
  CREATE INDEX "_special_communities_v_blocks_carousel2_parent_id_idx" ON "_special_communities_v_blocks_carousel2" USING btree ("_parent_id");
  CREATE INDEX "_special_communities_v_blocks_carousel2_path_idx" ON "_special_communities_v_blocks_carousel2" USING btree ("_path");
  CREATE UNIQUE INDEX "_special_communities_v_blocks_carousel2_locales_locale_paren" ON "_special_communities_v_blocks_carousel2_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_special_communities_v_blocks_community_header_2_links_order_idx" ON "_special_communities_v_blocks_community_header_2_links" USING btree ("_order");
  CREATE INDEX "_special_communities_v_blocks_community_header_2_links_parent_id_idx" ON "_special_communities_v_blocks_community_header_2_links" USING btree ("_parent_id");
  CREATE INDEX "_special_communities_v_blocks_community_header_2_links_locale_idx" ON "_special_communities_v_blocks_community_header_2_links" USING btree ("_locale");
  CREATE INDEX "_special_communities_v_blocks_community_header_2_order_idx" ON "_special_communities_v_blocks_community_header_2" USING btree ("_order");
  CREATE INDEX "_special_communities_v_blocks_community_header_2_parent_id_idx" ON "_special_communities_v_blocks_community_header_2" USING btree ("_parent_id");
  CREATE INDEX "_special_communities_v_blocks_community_header_2_path_idx" ON "_special_communities_v_blocks_community_header_2" USING btree ("_path");
  CREATE INDEX "_special_communities_v_blocks_community_header_2_locale_idx" ON "_special_communities_v_blocks_community_header_2" USING btree ("_locale");
  CREATE INDEX "_special_communities_v_blocks_community_header_2_image_i_idx" ON "_special_communities_v_blocks_community_header_2" USING btree ("image_asset_id");
  CREATE INDEX "_special_communities_v_blocks_hero1_2_links_order_idx" ON "_special_communities_v_blocks_hero1_2_links" USING btree ("_order");
  CREATE INDEX "_special_communities_v_blocks_hero1_2_links_parent_id_idx" ON "_special_communities_v_blocks_hero1_2_links" USING btree ("_parent_id");
  CREATE INDEX "_special_communities_v_blocks_hero1_2_links_locale_idx" ON "_special_communities_v_blocks_hero1_2_links" USING btree ("_locale");
  CREATE INDEX "_special_communities_v_blocks_hero1_2_order_idx" ON "_special_communities_v_blocks_hero1_2" USING btree ("_order");
  CREATE INDEX "_special_communities_v_blocks_hero1_2_parent_id_idx" ON "_special_communities_v_blocks_hero1_2" USING btree ("_parent_id");
  CREATE INDEX "_special_communities_v_blocks_hero1_2_path_idx" ON "_special_communities_v_blocks_hero1_2" USING btree ("_path");
  CREATE INDEX "_special_communities_v_blocks_hero1_2_locale_idx" ON "_special_communities_v_blocks_hero1_2" USING btree ("_locale");
  CREATE INDEX "_special_communities_v_blocks_hero1_2_image_image_asset_idx" ON "_special_communities_v_blocks_hero1_2" USING btree ("image_asset_id");
  CREATE INDEX "_special_communities_v_blocks_hero1_2_background_backgro_idx" ON "_special_communities_v_blocks_hero1_2" USING btree ("background_svg_pattern_id");
  CREATE INDEX "_special_communities_v_blocks_hero1_2_background_image_b_idx" ON "_special_communities_v_blocks_hero1_2" USING btree ("background_image_asset_id");
  CREATE INDEX "_special_communities_v_blocks_hero2_2_links_order_idx" ON "_special_communities_v_blocks_hero2_2_links" USING btree ("_order");
  CREATE INDEX "_special_communities_v_blocks_hero2_2_links_parent_id_idx" ON "_special_communities_v_blocks_hero2_2_links" USING btree ("_parent_id");
  CREATE INDEX "_special_communities_v_blocks_hero2_2_links_locale_idx" ON "_special_communities_v_blocks_hero2_2_links" USING btree ("_locale");
  CREATE INDEX "_special_communities_v_blocks_hero2_2_order_idx" ON "_special_communities_v_blocks_hero2_2" USING btree ("_order");
  CREATE INDEX "_special_communities_v_blocks_hero2_2_parent_id_idx" ON "_special_communities_v_blocks_hero2_2" USING btree ("_parent_id");
  CREATE INDEX "_special_communities_v_blocks_hero2_2_path_idx" ON "_special_communities_v_blocks_hero2_2" USING btree ("_path");
  CREATE INDEX "_special_communities_v_blocks_hero2_2_locale_idx" ON "_special_communities_v_blocks_hero2_2" USING btree ("_locale");
  CREATE INDEX "_special_communities_v_blocks_hero2_2_background_backgro_idx" ON "_special_communities_v_blocks_hero2_2" USING btree ("background_svg_pattern_id");
  CREATE INDEX "_special_communities_v_blocks_hero2_2_background_image_b_idx" ON "_special_communities_v_blocks_hero2_2" USING btree ("background_image_asset_id");
  CREATE INDEX "_special_communities_v_blocks_section_header_2_order_idx" ON "_special_communities_v_blocks_section_header_2" USING btree ("_order");
  CREATE INDEX "_special_communities_v_blocks_section_header_2_parent_id_idx" ON "_special_communities_v_blocks_section_header_2" USING btree ("_parent_id");
  CREATE INDEX "_special_communities_v_blocks_section_header_2_path_idx" ON "_special_communities_v_blocks_section_header_2" USING btree ("_path");
  CREATE INDEX "_special_communities_v_blocks_section_header_2_locale_idx" ON "_special_communities_v_blocks_section_header_2" USING btree ("_locale");
  CREATE INDEX "_special_communities_v_blocks_split_content_2_order_idx" ON "_special_communities_v_blocks_split_content_2" USING btree ("_order");
  CREATE INDEX "_special_communities_v_blocks_split_content_2_parent_id_idx" ON "_special_communities_v_blocks_split_content_2" USING btree ("_parent_id");
  CREATE INDEX "_special_communities_v_blocks_split_content_2_path_idx" ON "_special_communities_v_blocks_split_content_2" USING btree ("_path");
  CREATE INDEX "_special_communities_v_blocks_split_content_2_locale_idx" ON "_special_communities_v_blocks_split_content_2" USING btree ("_locale");
  CREATE INDEX "_special_communities_v_blocks_split_image_2_order_idx" ON "_special_communities_v_blocks_split_image_2" USING btree ("_order");
  CREATE INDEX "_special_communities_v_blocks_split_image_2_parent_id_idx" ON "_special_communities_v_blocks_split_image_2" USING btree ("_parent_id");
  CREATE INDEX "_special_communities_v_blocks_split_image_2_path_idx" ON "_special_communities_v_blocks_split_image_2" USING btree ("_path");
  CREATE INDEX "_special_communities_v_blocks_split_image_2_locale_idx" ON "_special_communities_v_blocks_split_image_2" USING btree ("_locale");
  CREATE INDEX "_special_communities_v_blocks_split_image_2_image_image__idx" ON "_special_communities_v_blocks_split_image_2" USING btree ("image_asset_id");
  CREATE INDEX "_special_communities_v_blocks_split_row_2_order_idx" ON "_special_communities_v_blocks_split_row_2" USING btree ("_order");
  CREATE INDEX "_special_communities_v_blocks_split_row_2_parent_id_idx" ON "_special_communities_v_blocks_split_row_2" USING btree ("_parent_id");
  CREATE INDEX "_special_communities_v_blocks_split_row_2_path_idx" ON "_special_communities_v_blocks_split_row_2" USING btree ("_path");
  CREATE INDEX "_special_communities_v_blocks_split_row_2_locale_idx" ON "_special_communities_v_blocks_split_row_2" USING btree ("_locale");
  CREATE INDEX "_special_communities_v_blocks_text_section_2_order_idx" ON "_special_communities_v_blocks_text_section_2" USING btree ("_order");
  CREATE INDEX "_special_communities_v_blocks_text_section_2_parent_id_idx" ON "_special_communities_v_blocks_text_section_2" USING btree ("_parent_id");
  CREATE INDEX "_special_communities_v_blocks_text_section_2_path_idx" ON "_special_communities_v_blocks_text_section_2" USING btree ("_path");
  CREATE INDEX "_special_communities_v_blocks_text_section_2_locale_idx" ON "_special_communities_v_blocks_text_section_2" USING btree ("_locale");
  CREATE INDEX "_special_communities_v_blocks_pictures_2_items_order_idx" ON "_special_communities_v_blocks_pictures_2_items" USING btree ("_order");
  CREATE INDEX "_special_communities_v_blocks_pictures_2_items_parent_id_idx" ON "_special_communities_v_blocks_pictures_2_items" USING btree ("_parent_id");
  CREATE INDEX "_special_communities_v_blocks_pictures_2_items_locale_idx" ON "_special_communities_v_blocks_pictures_2_items" USING btree ("_locale");
  CREATE INDEX "_special_communities_v_blocks_pictures_2_items_image_idx" ON "_special_communities_v_blocks_pictures_2_items" USING btree ("image_id");
  CREATE INDEX "_special_communities_v_blocks_pictures_2_order_idx" ON "_special_communities_v_blocks_pictures_2" USING btree ("_order");
  CREATE INDEX "_special_communities_v_blocks_pictures_2_parent_id_idx" ON "_special_communities_v_blocks_pictures_2" USING btree ("_parent_id");
  CREATE INDEX "_special_communities_v_blocks_pictures_2_path_idx" ON "_special_communities_v_blocks_pictures_2" USING btree ("_path");
  CREATE INDEX "_special_communities_v_blocks_pictures_2_locale_idx" ON "_special_communities_v_blocks_pictures_2" USING btree ("_locale");
  CREATE INDEX "_special_communities_v_blocks_carousel1_2_images_order_idx" ON "_special_communities_v_blocks_carousel1_2_images" USING btree ("_order");
  CREATE INDEX "_special_communities_v_blocks_carousel1_2_images_parent_id_idx" ON "_special_communities_v_blocks_carousel1_2_images" USING btree ("_parent_id");
  CREATE INDEX "_special_communities_v_blocks_carousel1_2_images_locale_idx" ON "_special_communities_v_blocks_carousel1_2_images" USING btree ("_locale");
  CREATE INDEX "_special_communities_v_blocks_carousel1_2_images_asset_idx" ON "_special_communities_v_blocks_carousel1_2_images" USING btree ("asset_id");
  CREATE INDEX "_special_communities_v_blocks_carousel1_2_order_idx" ON "_special_communities_v_blocks_carousel1_2" USING btree ("_order");
  CREATE INDEX "_special_communities_v_blocks_carousel1_2_parent_id_idx" ON "_special_communities_v_blocks_carousel1_2" USING btree ("_parent_id");
  CREATE INDEX "_special_communities_v_blocks_carousel1_2_path_idx" ON "_special_communities_v_blocks_carousel1_2" USING btree ("_path");
  CREATE INDEX "_special_communities_v_blocks_carousel1_2_locale_idx" ON "_special_communities_v_blocks_carousel1_2" USING btree ("_locale");
  CREATE INDEX "_special_communities_v_blocks_carousel1_2_background_bac_idx" ON "_special_communities_v_blocks_carousel1_2" USING btree ("background_svg_pattern_id");
  CREATE INDEX "_special_communities_v_blocks_carousel1_2_background_ima_idx" ON "_special_communities_v_blocks_carousel1_2" USING btree ("background_image_asset_id");
  CREATE INDEX "_special_communities_v_blocks_timeline_row_2_timelines_order_idx" ON "_special_communities_v_blocks_timeline_row_2_timelines" USING btree ("_order");
  CREATE INDEX "_special_communities_v_blocks_timeline_row_2_timelines_parent_id_idx" ON "_special_communities_v_blocks_timeline_row_2_timelines" USING btree ("_parent_id");
  CREATE INDEX "_special_communities_v_blocks_timeline_row_2_timelines_locale_idx" ON "_special_communities_v_blocks_timeline_row_2_timelines" USING btree ("_locale");
  CREATE INDEX "_special_communities_v_blocks_timeline_row_2_order_idx" ON "_special_communities_v_blocks_timeline_row_2" USING btree ("_order");
  CREATE INDEX "_special_communities_v_blocks_timeline_row_2_parent_id_idx" ON "_special_communities_v_blocks_timeline_row_2" USING btree ("_parent_id");
  CREATE INDEX "_special_communities_v_blocks_timeline_row_2_path_idx" ON "_special_communities_v_blocks_timeline_row_2" USING btree ("_path");
  CREATE INDEX "_special_communities_v_blocks_timeline_row_2_locale_idx" ON "_special_communities_v_blocks_timeline_row_2" USING btree ("_locale");
  CREATE INDEX "_special_communities_v_blocks_faqs_2_faqs_order_idx" ON "_special_communities_v_blocks_faqs_2_faqs" USING btree ("_order");
  CREATE INDEX "_special_communities_v_blocks_faqs_2_faqs_parent_id_idx" ON "_special_communities_v_blocks_faqs_2_faqs" USING btree ("_parent_id");
  CREATE INDEX "_special_communities_v_blocks_faqs_2_faqs_locale_idx" ON "_special_communities_v_blocks_faqs_2_faqs" USING btree ("_locale");
  CREATE INDEX "_special_communities_v_blocks_faqs_2_order_idx" ON "_special_communities_v_blocks_faqs_2" USING btree ("_order");
  CREATE INDEX "_special_communities_v_blocks_faqs_2_parent_id_idx" ON "_special_communities_v_blocks_faqs_2" USING btree ("_parent_id");
  CREATE INDEX "_special_communities_v_blocks_faqs_2_path_idx" ON "_special_communities_v_blocks_faqs_2" USING btree ("_path");
  CREATE INDEX "_special_communities_v_blocks_faqs_2_locale_idx" ON "_special_communities_v_blocks_faqs_2" USING btree ("_locale");
  CREATE INDEX "_special_communities_v_blocks_content_feed_2_kinds_order_idx" ON "_special_communities_v_blocks_content_feed_2_kinds" USING btree ("order");
  CREATE INDEX "_special_communities_v_blocks_content_feed_2_kinds_parent_idx" ON "_special_communities_v_blocks_content_feed_2_kinds" USING btree ("parent_id");
  CREATE INDEX "_special_communities_v_blocks_content_feed_2_kinds_locale_idx" ON "_special_communities_v_blocks_content_feed_2_kinds" USING btree ("locale");
  CREATE INDEX "_special_communities_v_blocks_content_feed_2_filters_regions_order_idx" ON "_special_communities_v_blocks_content_feed_2_filters_regions" USING btree ("order");
  CREATE INDEX "_special_communities_v_blocks_content_feed_2_filters_regions_parent_idx" ON "_special_communities_v_blocks_content_feed_2_filters_regions" USING btree ("parent_id");
  CREATE INDEX "_special_communities_v_blocks_content_feed_2_filters_regions_locale_idx" ON "_special_communities_v_blocks_content_feed_2_filters_regions" USING btree ("locale");
  CREATE INDEX "_special_communities_v_blocks_content_feed_2_order_idx" ON "_special_communities_v_blocks_content_feed_2" USING btree ("_order");
  CREATE INDEX "_special_communities_v_blocks_content_feed_2_parent_id_idx" ON "_special_communities_v_blocks_content_feed_2" USING btree ("_parent_id");
  CREATE INDEX "_special_communities_v_blocks_content_feed_2_path_idx" ON "_special_communities_v_blocks_content_feed_2" USING btree ("_path");
  CREATE INDEX "_special_communities_v_blocks_content_feed_2_locale_idx" ON "_special_communities_v_blocks_content_feed_2" USING btree ("_locale");
  CREATE INDEX "_special_communities_v_blocks_key_figures_2_items_order_idx" ON "_special_communities_v_blocks_key_figures_2_items" USING btree ("_order");
  CREATE INDEX "_special_communities_v_blocks_key_figures_2_items_parent_id_idx" ON "_special_communities_v_blocks_key_figures_2_items" USING btree ("_parent_id");
  CREATE INDEX "_special_communities_v_blocks_key_figures_2_items_locale_idx" ON "_special_communities_v_blocks_key_figures_2_items" USING btree ("_locale");
  CREATE INDEX "_special_communities_v_blocks_key_figures_2_order_idx" ON "_special_communities_v_blocks_key_figures_2" USING btree ("_order");
  CREATE INDEX "_special_communities_v_blocks_key_figures_2_parent_id_idx" ON "_special_communities_v_blocks_key_figures_2" USING btree ("_parent_id");
  CREATE INDEX "_special_communities_v_blocks_key_figures_2_path_idx" ON "_special_communities_v_blocks_key_figures_2" USING btree ("_path");
  CREATE INDEX "_special_communities_v_blocks_key_figures_2_locale_idx" ON "_special_communities_v_blocks_key_figures_2" USING btree ("_locale");
  CREATE INDEX "_special_communities_v_blocks_chart_2_annotations_order_idx" ON "_special_communities_v_blocks_chart_2_annotations" USING btree ("_order");
  CREATE INDEX "_special_communities_v_blocks_chart_2_annotations_parent_id_idx" ON "_special_communities_v_blocks_chart_2_annotations" USING btree ("_parent_id");
  CREATE INDEX "_special_communities_v_blocks_chart_2_annotations_locale_idx" ON "_special_communities_v_blocks_chart_2_annotations" USING btree ("_locale");
  CREATE INDEX "_special_communities_v_blocks_chart_2_order_idx" ON "_special_communities_v_blocks_chart_2" USING btree ("_order");
  CREATE INDEX "_special_communities_v_blocks_chart_2_parent_id_idx" ON "_special_communities_v_blocks_chart_2" USING btree ("_parent_id");
  CREATE INDEX "_special_communities_v_blocks_chart_2_path_idx" ON "_special_communities_v_blocks_chart_2" USING btree ("_path");
  CREATE INDEX "_special_communities_v_blocks_chart_2_locale_idx" ON "_special_communities_v_blocks_chart_2" USING btree ("_locale");
  CREATE INDEX "_special_communities_v_blocks_data_table_2_order_idx" ON "_special_communities_v_blocks_data_table_2" USING btree ("_order");
  CREATE INDEX "_special_communities_v_blocks_data_table_2_parent_id_idx" ON "_special_communities_v_blocks_data_table_2" USING btree ("_parent_id");
  CREATE INDEX "_special_communities_v_blocks_data_table_2_path_idx" ON "_special_communities_v_blocks_data_table_2" USING btree ("_path");
  CREATE INDEX "_special_communities_v_blocks_data_table_2_locale_idx" ON "_special_communities_v_blocks_data_table_2" USING btree ("_locale");
  CREATE INDEX "_special_communities_v_blocks_events_calendar_2_order_idx" ON "_special_communities_v_blocks_events_calendar_2" USING btree ("_order");
  CREATE INDEX "_special_communities_v_blocks_events_calendar_2_parent_id_idx" ON "_special_communities_v_blocks_events_calendar_2" USING btree ("_parent_id");
  CREATE INDEX "_special_communities_v_blocks_events_calendar_2_path_idx" ON "_special_communities_v_blocks_events_calendar_2" USING btree ("_path");
  CREATE INDEX "_special_communities_v_blocks_events_calendar_2_locale_idx" ON "_special_communities_v_blocks_events_calendar_2" USING btree ("_locale");
  CREATE INDEX "_special_communities_v_blocks_people_widget_2_order_idx" ON "_special_communities_v_blocks_people_widget_2" USING btree ("_order");
  CREATE INDEX "_special_communities_v_blocks_people_widget_2_parent_id_idx" ON "_special_communities_v_blocks_people_widget_2" USING btree ("_parent_id");
  CREATE INDEX "_special_communities_v_blocks_people_widget_2_path_idx" ON "_special_communities_v_blocks_people_widget_2" USING btree ("_path");
  CREATE INDEX "_special_communities_v_blocks_people_widget_2_locale_idx" ON "_special_communities_v_blocks_people_widget_2" USING btree ("_locale");
  CREATE INDEX "_special_communities_v_blocks_grid_card_2_order_idx" ON "_special_communities_v_blocks_grid_card_2" USING btree ("_order");
  CREATE INDEX "_special_communities_v_blocks_grid_card_2_parent_id_idx" ON "_special_communities_v_blocks_grid_card_2" USING btree ("_parent_id");
  CREATE INDEX "_special_communities_v_blocks_grid_card_2_path_idx" ON "_special_communities_v_blocks_grid_card_2" USING btree ("_path");
  CREATE INDEX "_special_communities_v_blocks_grid_card_2_locale_idx" ON "_special_communities_v_blocks_grid_card_2" USING btree ("_locale");
  CREATE INDEX "_special_communities_v_blocks_grid_card_2_image_image_as_idx" ON "_special_communities_v_blocks_grid_card_2" USING btree ("image_asset_id");
  CREATE INDEX "_special_communities_v_blocks_grid_agenda_2_order_idx" ON "_special_communities_v_blocks_grid_agenda_2" USING btree ("_order");
  CREATE INDEX "_special_communities_v_blocks_grid_agenda_2_parent_id_idx" ON "_special_communities_v_blocks_grid_agenda_2" USING btree ("_parent_id");
  CREATE INDEX "_special_communities_v_blocks_grid_agenda_2_path_idx" ON "_special_communities_v_blocks_grid_agenda_2" USING btree ("_path");
  CREATE INDEX "_special_communities_v_blocks_grid_agenda_2_locale_idx" ON "_special_communities_v_blocks_grid_agenda_2" USING btree ("_locale");
  CREATE INDEX "_special_communities_v_blocks_grid_agenda_2_agenda_idx" ON "_special_communities_v_blocks_grid_agenda_2" USING btree ("agenda_id");
  CREATE INDEX "_special_communities_v_blocks_grid_news_2_order_idx" ON "_special_communities_v_blocks_grid_news_2" USING btree ("_order");
  CREATE INDEX "_special_communities_v_blocks_grid_news_2_parent_id_idx" ON "_special_communities_v_blocks_grid_news_2" USING btree ("_parent_id");
  CREATE INDEX "_special_communities_v_blocks_grid_news_2_path_idx" ON "_special_communities_v_blocks_grid_news_2" USING btree ("_path");
  CREATE INDEX "_special_communities_v_blocks_grid_news_2_locale_idx" ON "_special_communities_v_blocks_grid_news_2" USING btree ("_locale");
  CREATE INDEX "_special_communities_v_blocks_grid_news_2_news_post_idx" ON "_special_communities_v_blocks_grid_news_2" USING btree ("news_post_id");
  CREATE INDEX "_special_communities_v_blocks_grid_row_2_order_idx" ON "_special_communities_v_blocks_grid_row_2" USING btree ("_order");
  CREATE INDEX "_special_communities_v_blocks_grid_row_2_parent_id_idx" ON "_special_communities_v_blocks_grid_row_2" USING btree ("_parent_id");
  CREATE INDEX "_special_communities_v_blocks_grid_row_2_path_idx" ON "_special_communities_v_blocks_grid_row_2" USING btree ("_path");
  CREATE INDEX "_special_communities_v_blocks_grid_row_2_locale_idx" ON "_special_communities_v_blocks_grid_row_2" USING btree ("_locale");
  CREATE INDEX "_special_communities_v_blocks_grid_row_2_header_image_he_idx" ON "_special_communities_v_blocks_grid_row_2" USING btree ("header_image_asset_id");
  CREATE INDEX "_special_communities_v_blocks_grid_row_2_background_back_idx" ON "_special_communities_v_blocks_grid_row_2" USING btree ("background_svg_pattern_id");
  CREATE INDEX "_special_communities_v_blocks_grid_row_2_background_imag_idx" ON "_special_communities_v_blocks_grid_row_2" USING btree ("background_image_asset_id");
  CREATE INDEX "_special_communities_v_blocks_region_map_2_order_idx" ON "_special_communities_v_blocks_region_map_2" USING btree ("_order");
  CREATE INDEX "_special_communities_v_blocks_region_map_2_parent_id_idx" ON "_special_communities_v_blocks_region_map_2" USING btree ("_parent_id");
  CREATE INDEX "_special_communities_v_blocks_region_map_2_path_idx" ON "_special_communities_v_blocks_region_map_2" USING btree ("_path");
  CREATE INDEX "_special_communities_v_blocks_region_map_2_locale_idx" ON "_special_communities_v_blocks_region_map_2" USING btree ("_locale");
  CREATE INDEX "_special_communities_v_blocks_community_carousel_2_order_idx" ON "_special_communities_v_blocks_community_carousel_2" USING btree ("_order");
  CREATE INDEX "_special_communities_v_blocks_community_carousel_2_parent_id_idx" ON "_special_communities_v_blocks_community_carousel_2" USING btree ("_parent_id");
  CREATE INDEX "_special_communities_v_blocks_community_carousel_2_path_idx" ON "_special_communities_v_blocks_community_carousel_2" USING btree ("_path");
  CREATE INDEX "_special_communities_v_blocks_community_carousel_2_locale_idx" ON "_special_communities_v_blocks_community_carousel_2" USING btree ("_locale");
  CREATE INDEX "_special_communities_v_blocks_atlas_embed_2_order_idx" ON "_special_communities_v_blocks_atlas_embed_2" USING btree ("_order");
  CREATE INDEX "_special_communities_v_blocks_atlas_embed_2_parent_id_idx" ON "_special_communities_v_blocks_atlas_embed_2" USING btree ("_parent_id");
  CREATE INDEX "_special_communities_v_blocks_atlas_embed_2_path_idx" ON "_special_communities_v_blocks_atlas_embed_2" USING btree ("_path");
  CREATE INDEX "_special_communities_v_blocks_atlas_embed_2_locale_idx" ON "_special_communities_v_blocks_atlas_embed_2" USING btree ("_locale");
  CREATE INDEX "_special_communities_v_blocks_cta1_2_links_order_idx" ON "_special_communities_v_blocks_cta1_2_links" USING btree ("_order");
  CREATE INDEX "_special_communities_v_blocks_cta1_2_links_parent_id_idx" ON "_special_communities_v_blocks_cta1_2_links" USING btree ("_parent_id");
  CREATE INDEX "_special_communities_v_blocks_cta1_2_links_locale_idx" ON "_special_communities_v_blocks_cta1_2_links" USING btree ("_locale");
  CREATE INDEX "_special_communities_v_blocks_cta1_2_order_idx" ON "_special_communities_v_blocks_cta1_2" USING btree ("_order");
  CREATE INDEX "_special_communities_v_blocks_cta1_2_parent_id_idx" ON "_special_communities_v_blocks_cta1_2" USING btree ("_parent_id");
  CREATE INDEX "_special_communities_v_blocks_cta1_2_path_idx" ON "_special_communities_v_blocks_cta1_2" USING btree ("_path");
  CREATE INDEX "_special_communities_v_blocks_cta1_2_locale_idx" ON "_special_communities_v_blocks_cta1_2" USING btree ("_locale");
  CREATE INDEX "_special_communities_v_blocks_cta1_2_background_backgrou_idx" ON "_special_communities_v_blocks_cta1_2" USING btree ("background_svg_pattern_id");
  CREATE INDEX "_special_communities_v_blocks_cta1_2_background_image_ba_idx" ON "_special_communities_v_blocks_cta1_2" USING btree ("background_image_asset_id");
  CREATE INDEX "_special_communities_v_blocks_submit_story_banner_2_order_idx" ON "_special_communities_v_blocks_submit_story_banner_2" USING btree ("_order");
  CREATE INDEX "_special_communities_v_blocks_submit_story_banner_2_parent_id_idx" ON "_special_communities_v_blocks_submit_story_banner_2" USING btree ("_parent_id");
  CREATE INDEX "_special_communities_v_blocks_submit_story_banner_2_path_idx" ON "_special_communities_v_blocks_submit_story_banner_2" USING btree ("_path");
  CREATE INDEX "_special_communities_v_blocks_submit_story_banner_2_locale_idx" ON "_special_communities_v_blocks_submit_story_banner_2" USING btree ("_locale");
  CREATE INDEX "_special_communities_v_blocks_submit_story_banner_2_illu_idx" ON "_special_communities_v_blocks_submit_story_banner_2" USING btree ("illustration_asset_id");
  CREATE INDEX "_special_communities_v_blocks_form_newsletter_2_order_idx" ON "_special_communities_v_blocks_form_newsletter_2" USING btree ("_order");
  CREATE INDEX "_special_communities_v_blocks_form_newsletter_2_parent_id_idx" ON "_special_communities_v_blocks_form_newsletter_2" USING btree ("_parent_id");
  CREATE INDEX "_special_communities_v_blocks_form_newsletter_2_path_idx" ON "_special_communities_v_blocks_form_newsletter_2" USING btree ("_path");
  CREATE INDEX "_special_communities_v_blocks_form_newsletter_2_locale_idx" ON "_special_communities_v_blocks_form_newsletter_2" USING btree ("_locale");
  CREATE INDEX "_special_communities_v_blocks_logo_cloud1_2_images_order_idx" ON "_special_communities_v_blocks_logo_cloud1_2_images" USING btree ("_order");
  CREATE INDEX "_special_communities_v_blocks_logo_cloud1_2_images_parent_id_idx" ON "_special_communities_v_blocks_logo_cloud1_2_images" USING btree ("_parent_id");
  CREATE INDEX "_special_communities_v_blocks_logo_cloud1_2_images_locale_idx" ON "_special_communities_v_blocks_logo_cloud1_2_images" USING btree ("_locale");
  CREATE INDEX "_special_communities_v_blocks_logo_cloud1_2_images_asset_idx" ON "_special_communities_v_blocks_logo_cloud1_2_images" USING btree ("asset_id");
  CREATE INDEX "_special_communities_v_blocks_logo_cloud1_2_order_idx" ON "_special_communities_v_blocks_logo_cloud1_2" USING btree ("_order");
  CREATE INDEX "_special_communities_v_blocks_logo_cloud1_2_parent_id_idx" ON "_special_communities_v_blocks_logo_cloud1_2" USING btree ("_parent_id");
  CREATE INDEX "_special_communities_v_blocks_logo_cloud1_2_path_idx" ON "_special_communities_v_blocks_logo_cloud1_2" USING btree ("_path");
  CREATE INDEX "_special_communities_v_blocks_logo_cloud1_2_locale_idx" ON "_special_communities_v_blocks_logo_cloud1_2" USING btree ("_locale");
  CREATE INDEX "_special_communities_v_blocks_carousel2_2_order_idx" ON "_special_communities_v_blocks_carousel2_2" USING btree ("_order");
  CREATE INDEX "_special_communities_v_blocks_carousel2_2_parent_id_idx" ON "_special_communities_v_blocks_carousel2_2" USING btree ("_parent_id");
  CREATE INDEX "_special_communities_v_blocks_carousel2_2_path_idx" ON "_special_communities_v_blocks_carousel2_2" USING btree ("_path");
  CREATE INDEX "_special_communities_v_blocks_carousel2_2_locale_idx" ON "_special_communities_v_blocks_carousel2_2" USING btree ("_locale");
  CREATE INDEX "_special_communities_v_parent_idx" ON "_special_communities_v" USING btree ("parent_id");
  CREATE INDEX "_special_communities_v_version_version_slug_idx" ON "_special_communities_v" USING btree ("version_slug");
  CREATE INDEX "_special_communities_v_version_card_image_version_card_i_idx" ON "_special_communities_v" USING btree ("version_card_image_asset_id");
  CREATE INDEX "_special_communities_v_version_og_image_version_og_image_idx" ON "_special_communities_v" USING btree ("version_og_image_asset_id");
  CREATE INDEX "_special_communities_v_version_version_updated_at_idx" ON "_special_communities_v" USING btree ("version_updated_at");
  CREATE INDEX "_special_communities_v_version_version_created_at_idx" ON "_special_communities_v" USING btree ("version_created_at");
  CREATE INDEX "_special_communities_v_version_version__status_idx" ON "_special_communities_v" USING btree ("version__status");
  CREATE INDEX "_special_communities_v_created_at_idx" ON "_special_communities_v" USING btree ("created_at");
  CREATE INDEX "_special_communities_v_updated_at_idx" ON "_special_communities_v" USING btree ("updated_at");
  CREATE INDEX "_special_communities_v_snapshot_idx" ON "_special_communities_v" USING btree ("snapshot");
  CREATE INDEX "_special_communities_v_published_locale_idx" ON "_special_communities_v" USING btree ("published_locale");
  CREATE INDEX "_special_communities_v_latest_idx" ON "_special_communities_v" USING btree ("latest");
  CREATE INDEX "_special_communities_v_autosave_idx" ON "_special_communities_v" USING btree ("autosave");
  CREATE UNIQUE INDEX "_special_communities_v_locales_locale_parent_id_unique" ON "_special_communities_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_special_communities_v_rels_order_idx" ON "_special_communities_v_rels" USING btree ("order");
  CREATE INDEX "_special_communities_v_rels_parent_idx" ON "_special_communities_v_rels" USING btree ("parent_id");
  CREATE INDEX "_special_communities_v_rels_path_idx" ON "_special_communities_v_rels" USING btree ("path");
  CREATE INDEX "_special_communities_v_rels_locale_idx" ON "_special_communities_v_rels" USING btree ("locale");
  CREATE INDEX "_special_communities_v_rels_tags_id_idx" ON "_special_communities_v_rels" USING btree ("tags_id","locale");
  CREATE INDEX "_special_communities_v_rels_case_studies_id_idx" ON "_special_communities_v_rels" USING btree ("case_studies_id","locale");
  CREATE INDEX "_special_communities_v_rels_news_posts_id_idx" ON "_special_communities_v_rels" USING btree ("news_posts_id","locale");
  CREATE INDEX "_special_communities_v_rels_events_id_idx" ON "_special_communities_v_rels" USING btree ("events_id","locale");
  CREATE INDEX "_special_communities_v_rels_lived_experiences_id_idx" ON "_special_communities_v_rels" USING btree ("lived_experiences_id","locale");
  CREATE INDEX "_special_communities_v_rels_research_outputs_id_idx" ON "_special_communities_v_rels" USING btree ("research_outputs_id","locale");
  CREATE INDEX "_special_communities_v_rels_agendas_id_idx" ON "_special_communities_v_rels" USING btree ("agendas_id","locale");
  CREATE INDEX "_special_communities_v_rels_regional_communities_id_idx" ON "_special_communities_v_rels" USING btree ("regional_communities_id","locale");
  CREATE INDEX "_special_communities_v_rels_organizations_id_idx" ON "_special_communities_v_rels" USING btree ("organizations_id","locale");
  CREATE INDEX "_special_communities_v_rels_testimonials_id_idx" ON "_special_communities_v_rels" USING btree ("testimonials_id","locale");
  CREATE INDEX "homepage_blocks_text_section_order_idx" ON "homepage_blocks_text_section" USING btree ("_order");
  CREATE INDEX "homepage_blocks_text_section_parent_id_idx" ON "homepage_blocks_text_section" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_text_section_path_idx" ON "homepage_blocks_text_section" USING btree ("_path");
  CREATE UNIQUE INDEX "homepage_blocks_text_section_locales_locale_parent_id_unique" ON "homepage_blocks_text_section_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "homepage_blocks_pictures_items_order_idx" ON "homepage_blocks_pictures_items" USING btree ("_order");
  CREATE INDEX "homepage_blocks_pictures_items_parent_id_idx" ON "homepage_blocks_pictures_items" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_pictures_items_image_idx" ON "homepage_blocks_pictures_items" USING btree ("image_id");
  CREATE UNIQUE INDEX "homepage_blocks_pictures_items_locales_locale_parent_id_uniq" ON "homepage_blocks_pictures_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "homepage_blocks_pictures_order_idx" ON "homepage_blocks_pictures" USING btree ("_order");
  CREATE INDEX "homepage_blocks_pictures_parent_id_idx" ON "homepage_blocks_pictures" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_pictures_path_idx" ON "homepage_blocks_pictures" USING btree ("_path");
  CREATE UNIQUE INDEX "homepage_blocks_pictures_locales_locale_parent_id_unique" ON "homepage_blocks_pictures_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "homepage_blocks_key_figures_items_order_idx" ON "homepage_blocks_key_figures_items" USING btree ("_order");
  CREATE INDEX "homepage_blocks_key_figures_items_parent_id_idx" ON "homepage_blocks_key_figures_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "homepage_blocks_key_figures_items_locales_locale_parent_id_u" ON "homepage_blocks_key_figures_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "homepage_blocks_key_figures_order_idx" ON "homepage_blocks_key_figures" USING btree ("_order");
  CREATE INDEX "homepage_blocks_key_figures_parent_id_idx" ON "homepage_blocks_key_figures" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_key_figures_path_idx" ON "homepage_blocks_key_figures" USING btree ("_path");
  CREATE UNIQUE INDEX "homepage_blocks_key_figures_locales_locale_parent_id_unique" ON "homepage_blocks_key_figures_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "homepage_blocks_chart_annotations_order_idx" ON "homepage_blocks_chart_annotations" USING btree ("_order");
  CREATE INDEX "homepage_blocks_chart_annotations_parent_id_idx" ON "homepage_blocks_chart_annotations" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_chart_order_idx" ON "homepage_blocks_chart" USING btree ("_order");
  CREATE INDEX "homepage_blocks_chart_parent_id_idx" ON "homepage_blocks_chart" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_chart_path_idx" ON "homepage_blocks_chart" USING btree ("_path");
  CREATE UNIQUE INDEX "homepage_blocks_chart_locales_locale_parent_id_unique" ON "homepage_blocks_chart_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "homepage_blocks_data_table_order_idx" ON "homepage_blocks_data_table" USING btree ("_order");
  CREATE INDEX "homepage_blocks_data_table_parent_id_idx" ON "homepage_blocks_data_table" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_data_table_path_idx" ON "homepage_blocks_data_table" USING btree ("_path");
  CREATE UNIQUE INDEX "homepage_blocks_data_table_locales_locale_parent_id_unique" ON "homepage_blocks_data_table_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "homepage_blocks_text_section_2_order_idx" ON "homepage_blocks_text_section_2" USING btree ("_order");
  CREATE INDEX "homepage_blocks_text_section_2_parent_id_idx" ON "homepage_blocks_text_section_2" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_text_section_2_path_idx" ON "homepage_blocks_text_section_2" USING btree ("_path");
  CREATE INDEX "homepage_blocks_text_section_2_locale_idx" ON "homepage_blocks_text_section_2" USING btree ("_locale");
  CREATE INDEX "homepage_blocks_pictures_2_items_order_idx" ON "homepage_blocks_pictures_2_items" USING btree ("_order");
  CREATE INDEX "homepage_blocks_pictures_2_items_parent_id_idx" ON "homepage_blocks_pictures_2_items" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_pictures_2_items_locale_idx" ON "homepage_blocks_pictures_2_items" USING btree ("_locale");
  CREATE INDEX "homepage_blocks_pictures_2_items_image_idx" ON "homepage_blocks_pictures_2_items" USING btree ("image_id");
  CREATE INDEX "homepage_blocks_pictures_2_order_idx" ON "homepage_blocks_pictures_2" USING btree ("_order");
  CREATE INDEX "homepage_blocks_pictures_2_parent_id_idx" ON "homepage_blocks_pictures_2" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_pictures_2_path_idx" ON "homepage_blocks_pictures_2" USING btree ("_path");
  CREATE INDEX "homepage_blocks_pictures_2_locale_idx" ON "homepage_blocks_pictures_2" USING btree ("_locale");
  CREATE INDEX "homepage_blocks_key_figures_2_items_order_idx" ON "homepage_blocks_key_figures_2_items" USING btree ("_order");
  CREATE INDEX "homepage_blocks_key_figures_2_items_parent_id_idx" ON "homepage_blocks_key_figures_2_items" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_key_figures_2_items_locale_idx" ON "homepage_blocks_key_figures_2_items" USING btree ("_locale");
  CREATE INDEX "homepage_blocks_key_figures_2_order_idx" ON "homepage_blocks_key_figures_2" USING btree ("_order");
  CREATE INDEX "homepage_blocks_key_figures_2_parent_id_idx" ON "homepage_blocks_key_figures_2" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_key_figures_2_path_idx" ON "homepage_blocks_key_figures_2" USING btree ("_path");
  CREATE INDEX "homepage_blocks_key_figures_2_locale_idx" ON "homepage_blocks_key_figures_2" USING btree ("_locale");
  CREATE INDEX "homepage_blocks_chart_2_annotations_order_idx" ON "homepage_blocks_chart_2_annotations" USING btree ("_order");
  CREATE INDEX "homepage_blocks_chart_2_annotations_parent_id_idx" ON "homepage_blocks_chart_2_annotations" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_chart_2_annotations_locale_idx" ON "homepage_blocks_chart_2_annotations" USING btree ("_locale");
  CREATE INDEX "homepage_blocks_chart_2_order_idx" ON "homepage_blocks_chart_2" USING btree ("_order");
  CREATE INDEX "homepage_blocks_chart_2_parent_id_idx" ON "homepage_blocks_chart_2" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_chart_2_path_idx" ON "homepage_blocks_chart_2" USING btree ("_path");
  CREATE INDEX "homepage_blocks_chart_2_locale_idx" ON "homepage_blocks_chart_2" USING btree ("_locale");
  CREATE INDEX "homepage_blocks_data_table_2_order_idx" ON "homepage_blocks_data_table_2" USING btree ("_order");
  CREATE INDEX "homepage_blocks_data_table_2_parent_id_idx" ON "homepage_blocks_data_table_2" USING btree ("_parent_id");
  CREATE INDEX "homepage_blocks_data_table_2_path_idx" ON "homepage_blocks_data_table_2" USING btree ("_path");
  CREATE INDEX "homepage_blocks_data_table_2_locale_idx" ON "homepage_blocks_data_table_2" USING btree ("_locale");
  CREATE INDEX "_homepage_v_blocks_text_section_order_idx" ON "_homepage_v_blocks_text_section" USING btree ("_order");
  CREATE INDEX "_homepage_v_blocks_text_section_parent_id_idx" ON "_homepage_v_blocks_text_section" USING btree ("_parent_id");
  CREATE INDEX "_homepage_v_blocks_text_section_path_idx" ON "_homepage_v_blocks_text_section" USING btree ("_path");
  CREATE UNIQUE INDEX "_homepage_v_blocks_text_section_locales_locale_parent_id_uni" ON "_homepage_v_blocks_text_section_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_homepage_v_blocks_pictures_items_order_idx" ON "_homepage_v_blocks_pictures_items" USING btree ("_order");
  CREATE INDEX "_homepage_v_blocks_pictures_items_parent_id_idx" ON "_homepage_v_blocks_pictures_items" USING btree ("_parent_id");
  CREATE INDEX "_homepage_v_blocks_pictures_items_image_idx" ON "_homepage_v_blocks_pictures_items" USING btree ("image_id");
  CREATE UNIQUE INDEX "_homepage_v_blocks_pictures_items_locales_locale_parent_id_u" ON "_homepage_v_blocks_pictures_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_homepage_v_blocks_pictures_order_idx" ON "_homepage_v_blocks_pictures" USING btree ("_order");
  CREATE INDEX "_homepage_v_blocks_pictures_parent_id_idx" ON "_homepage_v_blocks_pictures" USING btree ("_parent_id");
  CREATE INDEX "_homepage_v_blocks_pictures_path_idx" ON "_homepage_v_blocks_pictures" USING btree ("_path");
  CREATE UNIQUE INDEX "_homepage_v_blocks_pictures_locales_locale_parent_id_unique" ON "_homepage_v_blocks_pictures_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_homepage_v_blocks_key_figures_items_order_idx" ON "_homepage_v_blocks_key_figures_items" USING btree ("_order");
  CREATE INDEX "_homepage_v_blocks_key_figures_items_parent_id_idx" ON "_homepage_v_blocks_key_figures_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_homepage_v_blocks_key_figures_items_locales_locale_parent_i" ON "_homepage_v_blocks_key_figures_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_homepage_v_blocks_key_figures_order_idx" ON "_homepage_v_blocks_key_figures" USING btree ("_order");
  CREATE INDEX "_homepage_v_blocks_key_figures_parent_id_idx" ON "_homepage_v_blocks_key_figures" USING btree ("_parent_id");
  CREATE INDEX "_homepage_v_blocks_key_figures_path_idx" ON "_homepage_v_blocks_key_figures" USING btree ("_path");
  CREATE UNIQUE INDEX "_homepage_v_blocks_key_figures_locales_locale_parent_id_uniq" ON "_homepage_v_blocks_key_figures_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_homepage_v_blocks_chart_annotations_order_idx" ON "_homepage_v_blocks_chart_annotations" USING btree ("_order");
  CREATE INDEX "_homepage_v_blocks_chart_annotations_parent_id_idx" ON "_homepage_v_blocks_chart_annotations" USING btree ("_parent_id");
  CREATE INDEX "_homepage_v_blocks_chart_order_idx" ON "_homepage_v_blocks_chart" USING btree ("_order");
  CREATE INDEX "_homepage_v_blocks_chart_parent_id_idx" ON "_homepage_v_blocks_chart" USING btree ("_parent_id");
  CREATE INDEX "_homepage_v_blocks_chart_path_idx" ON "_homepage_v_blocks_chart" USING btree ("_path");
  CREATE UNIQUE INDEX "_homepage_v_blocks_chart_locales_locale_parent_id_unique" ON "_homepage_v_blocks_chart_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_homepage_v_blocks_data_table_order_idx" ON "_homepage_v_blocks_data_table" USING btree ("_order");
  CREATE INDEX "_homepage_v_blocks_data_table_parent_id_idx" ON "_homepage_v_blocks_data_table" USING btree ("_parent_id");
  CREATE INDEX "_homepage_v_blocks_data_table_path_idx" ON "_homepage_v_blocks_data_table" USING btree ("_path");
  CREATE UNIQUE INDEX "_homepage_v_blocks_data_table_locales_locale_parent_id_uniqu" ON "_homepage_v_blocks_data_table_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_homepage_v_blocks_text_section_2_order_idx" ON "_homepage_v_blocks_text_section_2" USING btree ("_order");
  CREATE INDEX "_homepage_v_blocks_text_section_2_parent_id_idx" ON "_homepage_v_blocks_text_section_2" USING btree ("_parent_id");
  CREATE INDEX "_homepage_v_blocks_text_section_2_path_idx" ON "_homepage_v_blocks_text_section_2" USING btree ("_path");
  CREATE INDEX "_homepage_v_blocks_text_section_2_locale_idx" ON "_homepage_v_blocks_text_section_2" USING btree ("_locale");
  CREATE INDEX "_homepage_v_blocks_pictures_2_items_order_idx" ON "_homepage_v_blocks_pictures_2_items" USING btree ("_order");
  CREATE INDEX "_homepage_v_blocks_pictures_2_items_parent_id_idx" ON "_homepage_v_blocks_pictures_2_items" USING btree ("_parent_id");
  CREATE INDEX "_homepage_v_blocks_pictures_2_items_locale_idx" ON "_homepage_v_blocks_pictures_2_items" USING btree ("_locale");
  CREATE INDEX "_homepage_v_blocks_pictures_2_items_image_idx" ON "_homepage_v_blocks_pictures_2_items" USING btree ("image_id");
  CREATE INDEX "_homepage_v_blocks_pictures_2_order_idx" ON "_homepage_v_blocks_pictures_2" USING btree ("_order");
  CREATE INDEX "_homepage_v_blocks_pictures_2_parent_id_idx" ON "_homepage_v_blocks_pictures_2" USING btree ("_parent_id");
  CREATE INDEX "_homepage_v_blocks_pictures_2_path_idx" ON "_homepage_v_blocks_pictures_2" USING btree ("_path");
  CREATE INDEX "_homepage_v_blocks_pictures_2_locale_idx" ON "_homepage_v_blocks_pictures_2" USING btree ("_locale");
  CREATE INDEX "_homepage_v_blocks_key_figures_2_items_order_idx" ON "_homepage_v_blocks_key_figures_2_items" USING btree ("_order");
  CREATE INDEX "_homepage_v_blocks_key_figures_2_items_parent_id_idx" ON "_homepage_v_blocks_key_figures_2_items" USING btree ("_parent_id");
  CREATE INDEX "_homepage_v_blocks_key_figures_2_items_locale_idx" ON "_homepage_v_blocks_key_figures_2_items" USING btree ("_locale");
  CREATE INDEX "_homepage_v_blocks_key_figures_2_order_idx" ON "_homepage_v_blocks_key_figures_2" USING btree ("_order");
  CREATE INDEX "_homepage_v_blocks_key_figures_2_parent_id_idx" ON "_homepage_v_blocks_key_figures_2" USING btree ("_parent_id");
  CREATE INDEX "_homepage_v_blocks_key_figures_2_path_idx" ON "_homepage_v_blocks_key_figures_2" USING btree ("_path");
  CREATE INDEX "_homepage_v_blocks_key_figures_2_locale_idx" ON "_homepage_v_blocks_key_figures_2" USING btree ("_locale");
  CREATE INDEX "_homepage_v_blocks_chart_2_annotations_order_idx" ON "_homepage_v_blocks_chart_2_annotations" USING btree ("_order");
  CREATE INDEX "_homepage_v_blocks_chart_2_annotations_parent_id_idx" ON "_homepage_v_blocks_chart_2_annotations" USING btree ("_parent_id");
  CREATE INDEX "_homepage_v_blocks_chart_2_annotations_locale_idx" ON "_homepage_v_blocks_chart_2_annotations" USING btree ("_locale");
  CREATE INDEX "_homepage_v_blocks_chart_2_order_idx" ON "_homepage_v_blocks_chart_2" USING btree ("_order");
  CREATE INDEX "_homepage_v_blocks_chart_2_parent_id_idx" ON "_homepage_v_blocks_chart_2" USING btree ("_parent_id");
  CREATE INDEX "_homepage_v_blocks_chart_2_path_idx" ON "_homepage_v_blocks_chart_2" USING btree ("_path");
  CREATE INDEX "_homepage_v_blocks_chart_2_locale_idx" ON "_homepage_v_blocks_chart_2" USING btree ("_locale");
  CREATE INDEX "_homepage_v_blocks_data_table_2_order_idx" ON "_homepage_v_blocks_data_table_2" USING btree ("_order");
  CREATE INDEX "_homepage_v_blocks_data_table_2_parent_id_idx" ON "_homepage_v_blocks_data_table_2" USING btree ("_parent_id");
  CREATE INDEX "_homepage_v_blocks_data_table_2_path_idx" ON "_homepage_v_blocks_data_table_2" USING btree ("_path");
  CREATE INDEX "_homepage_v_blocks_data_table_2_locale_idx" ON "_homepage_v_blocks_data_table_2" USING btree ("_locale");
  ALTER TABLE "regional_communities_blocks_community_header" ADD CONSTRAINT "regional_communities_blocks_community_header_image_asset_id_media_id_fk" FOREIGN KEY ("image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "regional_communities_blocks_community_header_2" ADD CONSTRAINT "regional_communities_blocks_community_header_2_image_asset_id_media_id_fk" FOREIGN KEY ("image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_regional_communities_v_blocks_community_header" ADD CONSTRAINT "_regional_communities_v_blocks_community_header_image_asset_id_media_id_fk" FOREIGN KEY ("image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_regional_communities_v_blocks_community_header_2" ADD CONSTRAINT "_regional_communities_v_blocks_community_header_2_image_asset_id_media_id_fk" FOREIGN KEY ("image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_special_communities_fk" FOREIGN KEY ("special_communities_id") REFERENCES "public"."special_communities"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "regional_communities_blocks_community_header_image_image_idx" ON "regional_communities_blocks_community_header" USING btree ("image_asset_id");
  CREATE INDEX "regional_communities_blocks_community_header_2_image_ima_idx" ON "regional_communities_blocks_community_header_2" USING btree ("image_asset_id");
  CREATE INDEX "_regional_communities_v_blocks_community_header_image_im_idx" ON "_regional_communities_v_blocks_community_header" USING btree ("image_asset_id");
  CREATE INDEX "_regional_communities_v_blocks_community_header_2_image__idx" ON "_regional_communities_v_blocks_community_header_2" USING btree ("image_asset_id");
  CREATE INDEX "payload_locked_documents_rels_special_communities_id_idx" ON "payload_locked_documents_rels" USING btree ("special_communities_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_text_section" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_text_section_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_pictures_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_pictures_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_pictures" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_pictures_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_key_figures_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_key_figures_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_key_figures" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_key_figures_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_chart_annotations" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_chart" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_chart_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_data_table" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_data_table_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_text_section_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_pictures_2_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_pictures_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_key_figures_2_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_key_figures_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_chart_2_annotations" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_chart_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_data_table_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_text_section" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_text_section_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_pictures_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_pictures_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_pictures" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_pictures_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_key_figures_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_key_figures_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_key_figures" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_key_figures_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_chart_annotations" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_chart" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_chart_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_data_table" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_data_table_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_text_section_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_pictures_2_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_pictures_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_key_figures_2_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_key_figures_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_chart_2_annotations" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_chart_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_data_table_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "regional_communities_blocks_community_header_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "regional_communities_blocks_community_header_links_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "regional_communities_blocks_text_section" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "regional_communities_blocks_text_section_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "regional_communities_blocks_pictures_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "regional_communities_blocks_pictures_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "regional_communities_blocks_pictures" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "regional_communities_blocks_pictures_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "regional_communities_blocks_key_figures_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "regional_communities_blocks_key_figures_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "regional_communities_blocks_key_figures" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "regional_communities_blocks_key_figures_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "regional_communities_blocks_chart_annotations" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "regional_communities_blocks_chart" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "regional_communities_blocks_chart_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "regional_communities_blocks_data_table" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "regional_communities_blocks_data_table_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "regional_communities_blocks_community_header_2_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "regional_communities_blocks_text_section_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "regional_communities_blocks_pictures_2_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "regional_communities_blocks_pictures_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "regional_communities_blocks_key_figures_2_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "regional_communities_blocks_key_figures_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "regional_communities_blocks_chart_2_annotations" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "regional_communities_blocks_chart_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "regional_communities_blocks_data_table_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_regional_communities_v_blocks_community_header_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_regional_communities_v_blocks_community_header_links_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_regional_communities_v_blocks_text_section" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_regional_communities_v_blocks_text_section_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_regional_communities_v_blocks_pictures_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_regional_communities_v_blocks_pictures_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_regional_communities_v_blocks_pictures" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_regional_communities_v_blocks_pictures_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_regional_communities_v_blocks_key_figures_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_regional_communities_v_blocks_key_figures_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_regional_communities_v_blocks_key_figures" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_regional_communities_v_blocks_key_figures_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_regional_communities_v_blocks_chart_annotations" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_regional_communities_v_blocks_chart" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_regional_communities_v_blocks_chart_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_regional_communities_v_blocks_data_table" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_regional_communities_v_blocks_data_table_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_regional_communities_v_blocks_community_header_2_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_regional_communities_v_blocks_text_section_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_regional_communities_v_blocks_pictures_2_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_regional_communities_v_blocks_pictures_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_regional_communities_v_blocks_key_figures_2_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_regional_communities_v_blocks_key_figures_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_regional_communities_v_blocks_chart_2_annotations" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_regional_communities_v_blocks_chart_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_regional_communities_v_blocks_data_table_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_community_header_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_community_header_links_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_community_header" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_community_header_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_hero1_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_hero1_links_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_hero1" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_hero1_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_hero2_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_hero2_links_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_hero2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_hero2_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_section_header" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_section_header_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_split_content" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_split_content_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_split_image" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_split_image_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_split_row" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_split_row_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_text_section" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_text_section_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_pictures_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_pictures_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_pictures" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_pictures_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_carousel1_images" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_carousel1_images_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_carousel1" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_carousel1_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_timeline_row_timelines" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_timeline_row_timelines_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_timeline_row" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_timeline_row_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_faqs_faqs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_faqs_faqs_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_faqs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_faqs_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_content_feed_kinds" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_content_feed_filters_regions" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_content_feed" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_content_feed_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_key_figures_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_key_figures_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_key_figures" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_key_figures_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_chart_annotations" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_chart" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_chart_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_data_table" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_data_table_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_events_calendar" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_events_calendar_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_people_widget" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_people_widget_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_grid_card" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_grid_card_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_grid_agenda" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_grid_news" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_grid_news_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_grid_row" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_grid_row_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_region_map" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_region_map_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_community_carousel" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_community_carousel_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_atlas_embed" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_atlas_embed_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_cta1_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_cta1_links_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_cta1" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_cta1_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_submit_story_banner" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_submit_story_banner_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_form_newsletter" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_form_newsletter_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_logo_cloud1_images" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_logo_cloud1_images_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_logo_cloud1" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_logo_cloud1_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_carousel2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_carousel2_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_community_header_2_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_community_header_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_hero1_2_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_hero1_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_hero2_2_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_hero2_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_section_header_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_split_content_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_split_image_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_split_row_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_text_section_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_pictures_2_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_pictures_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_carousel1_2_images" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_carousel1_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_timeline_row_2_timelines" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_timeline_row_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_faqs_2_faqs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_faqs_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_content_feed_2_kinds" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_content_feed_2_filters_regions" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_content_feed_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_key_figures_2_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_key_figures_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_chart_2_annotations" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_chart_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_data_table_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_events_calendar_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_people_widget_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_grid_card_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_grid_agenda_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_grid_news_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_grid_row_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_region_map_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_community_carousel_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_atlas_embed_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_cta1_2_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_cta1_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_submit_story_banner_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_form_newsletter_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_logo_cloud1_2_images" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_logo_cloud1_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_blocks_carousel2_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "special_communities_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_community_header_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_community_header_links_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_community_header" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_community_header_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_hero1_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_hero1_links_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_hero1" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_hero1_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_hero2_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_hero2_links_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_hero2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_hero2_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_section_header" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_section_header_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_split_content" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_split_content_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_split_image" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_split_image_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_split_row" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_split_row_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_text_section" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_text_section_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_pictures_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_pictures_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_pictures" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_pictures_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_carousel1_images" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_carousel1_images_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_carousel1" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_carousel1_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_timeline_row_timelines" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_timeline_row_timelines_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_timeline_row" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_timeline_row_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_faqs_faqs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_faqs_faqs_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_faqs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_faqs_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_content_feed_kinds" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_content_feed_filters_regions" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_content_feed" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_content_feed_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_key_figures_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_key_figures_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_key_figures" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_key_figures_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_chart_annotations" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_chart" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_chart_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_data_table" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_data_table_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_events_calendar" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_events_calendar_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_people_widget" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_people_widget_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_grid_card" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_grid_card_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_grid_agenda" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_grid_news" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_grid_news_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_grid_row" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_grid_row_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_region_map" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_region_map_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_community_carousel" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_community_carousel_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_atlas_embed" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_atlas_embed_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_cta1_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_cta1_links_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_cta1" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_cta1_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_submit_story_banner" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_submit_story_banner_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_form_newsletter" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_form_newsletter_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_logo_cloud1_images" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_logo_cloud1_images_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_logo_cloud1" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_logo_cloud1_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_carousel2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_carousel2_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_community_header_2_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_community_header_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_hero1_2_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_hero1_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_hero2_2_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_hero2_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_section_header_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_split_content_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_split_image_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_split_row_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_text_section_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_pictures_2_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_pictures_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_carousel1_2_images" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_carousel1_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_timeline_row_2_timelines" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_timeline_row_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_faqs_2_faqs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_faqs_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_content_feed_2_kinds" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_content_feed_2_filters_regions" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_content_feed_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_key_figures_2_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_key_figures_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_chart_2_annotations" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_chart_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_data_table_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_events_calendar_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_people_widget_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_grid_card_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_grid_agenda_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_grid_news_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_grid_row_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_region_map_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_community_carousel_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_atlas_embed_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_cta1_2_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_cta1_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_submit_story_banner_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_form_newsletter_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_logo_cloud1_2_images" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_logo_cloud1_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_blocks_carousel2_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_special_communities_v_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "homepage_blocks_text_section" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "homepage_blocks_text_section_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "homepage_blocks_pictures_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "homepage_blocks_pictures_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "homepage_blocks_pictures" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "homepage_blocks_pictures_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "homepage_blocks_key_figures_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "homepage_blocks_key_figures_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "homepage_blocks_key_figures" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "homepage_blocks_key_figures_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "homepage_blocks_chart_annotations" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "homepage_blocks_chart" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "homepage_blocks_chart_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "homepage_blocks_data_table" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "homepage_blocks_data_table_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "homepage_blocks_text_section_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "homepage_blocks_pictures_2_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "homepage_blocks_pictures_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "homepage_blocks_key_figures_2_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "homepage_blocks_key_figures_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "homepage_blocks_chart_2_annotations" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "homepage_blocks_chart_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "homepage_blocks_data_table_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_homepage_v_blocks_text_section" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_homepage_v_blocks_text_section_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_homepage_v_blocks_pictures_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_homepage_v_blocks_pictures_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_homepage_v_blocks_pictures" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_homepage_v_blocks_pictures_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_homepage_v_blocks_key_figures_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_homepage_v_blocks_key_figures_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_homepage_v_blocks_key_figures" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_homepage_v_blocks_key_figures_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_homepage_v_blocks_chart_annotations" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_homepage_v_blocks_chart" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_homepage_v_blocks_chart_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_homepage_v_blocks_data_table" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_homepage_v_blocks_data_table_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_homepage_v_blocks_text_section_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_homepage_v_blocks_pictures_2_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_homepage_v_blocks_pictures_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_homepage_v_blocks_key_figures_2_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_homepage_v_blocks_key_figures_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_homepage_v_blocks_chart_2_annotations" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_homepage_v_blocks_chart_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_homepage_v_blocks_data_table_2" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "pages_blocks_text_section" CASCADE;
  DROP TABLE "pages_blocks_text_section_locales" CASCADE;
  DROP TABLE "pages_blocks_pictures_items" CASCADE;
  DROP TABLE "pages_blocks_pictures_items_locales" CASCADE;
  DROP TABLE "pages_blocks_pictures" CASCADE;
  DROP TABLE "pages_blocks_pictures_locales" CASCADE;
  DROP TABLE "pages_blocks_key_figures_items" CASCADE;
  DROP TABLE "pages_blocks_key_figures_items_locales" CASCADE;
  DROP TABLE "pages_blocks_key_figures" CASCADE;
  DROP TABLE "pages_blocks_key_figures_locales" CASCADE;
  DROP TABLE "pages_blocks_chart_annotations" CASCADE;
  DROP TABLE "pages_blocks_chart" CASCADE;
  DROP TABLE "pages_blocks_chart_locales" CASCADE;
  DROP TABLE "pages_blocks_data_table" CASCADE;
  DROP TABLE "pages_blocks_data_table_locales" CASCADE;
  DROP TABLE "pages_blocks_text_section_2" CASCADE;
  DROP TABLE "pages_blocks_pictures_2_items" CASCADE;
  DROP TABLE "pages_blocks_pictures_2" CASCADE;
  DROP TABLE "pages_blocks_key_figures_2_items" CASCADE;
  DROP TABLE "pages_blocks_key_figures_2" CASCADE;
  DROP TABLE "pages_blocks_chart_2_annotations" CASCADE;
  DROP TABLE "pages_blocks_chart_2" CASCADE;
  DROP TABLE "pages_blocks_data_table_2" CASCADE;
  DROP TABLE "_pages_v_blocks_text_section" CASCADE;
  DROP TABLE "_pages_v_blocks_text_section_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_pictures_items" CASCADE;
  DROP TABLE "_pages_v_blocks_pictures_items_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_pictures" CASCADE;
  DROP TABLE "_pages_v_blocks_pictures_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_key_figures_items" CASCADE;
  DROP TABLE "_pages_v_blocks_key_figures_items_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_key_figures" CASCADE;
  DROP TABLE "_pages_v_blocks_key_figures_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_chart_annotations" CASCADE;
  DROP TABLE "_pages_v_blocks_chart" CASCADE;
  DROP TABLE "_pages_v_blocks_chart_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_data_table" CASCADE;
  DROP TABLE "_pages_v_blocks_data_table_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_text_section_2" CASCADE;
  DROP TABLE "_pages_v_blocks_pictures_2_items" CASCADE;
  DROP TABLE "_pages_v_blocks_pictures_2" CASCADE;
  DROP TABLE "_pages_v_blocks_key_figures_2_items" CASCADE;
  DROP TABLE "_pages_v_blocks_key_figures_2" CASCADE;
  DROP TABLE "_pages_v_blocks_chart_2_annotations" CASCADE;
  DROP TABLE "_pages_v_blocks_chart_2" CASCADE;
  DROP TABLE "_pages_v_blocks_data_table_2" CASCADE;
  DROP TABLE "regional_communities_blocks_community_header_links" CASCADE;
  DROP TABLE "regional_communities_blocks_community_header_links_locales" CASCADE;
  DROP TABLE "regional_communities_blocks_text_section" CASCADE;
  DROP TABLE "regional_communities_blocks_text_section_locales" CASCADE;
  DROP TABLE "regional_communities_blocks_pictures_items" CASCADE;
  DROP TABLE "regional_communities_blocks_pictures_items_locales" CASCADE;
  DROP TABLE "regional_communities_blocks_pictures" CASCADE;
  DROP TABLE "regional_communities_blocks_pictures_locales" CASCADE;
  DROP TABLE "regional_communities_blocks_key_figures_items" CASCADE;
  DROP TABLE "regional_communities_blocks_key_figures_items_locales" CASCADE;
  DROP TABLE "regional_communities_blocks_key_figures" CASCADE;
  DROP TABLE "regional_communities_blocks_key_figures_locales" CASCADE;
  DROP TABLE "regional_communities_blocks_chart_annotations" CASCADE;
  DROP TABLE "regional_communities_blocks_chart" CASCADE;
  DROP TABLE "regional_communities_blocks_chart_locales" CASCADE;
  DROP TABLE "regional_communities_blocks_data_table" CASCADE;
  DROP TABLE "regional_communities_blocks_data_table_locales" CASCADE;
  DROP TABLE "regional_communities_blocks_community_header_2_links" CASCADE;
  DROP TABLE "regional_communities_blocks_text_section_2" CASCADE;
  DROP TABLE "regional_communities_blocks_pictures_2_items" CASCADE;
  DROP TABLE "regional_communities_blocks_pictures_2" CASCADE;
  DROP TABLE "regional_communities_blocks_key_figures_2_items" CASCADE;
  DROP TABLE "regional_communities_blocks_key_figures_2" CASCADE;
  DROP TABLE "regional_communities_blocks_chart_2_annotations" CASCADE;
  DROP TABLE "regional_communities_blocks_chart_2" CASCADE;
  DROP TABLE "regional_communities_blocks_data_table_2" CASCADE;
  DROP TABLE "_regional_communities_v_blocks_community_header_links" CASCADE;
  DROP TABLE "_regional_communities_v_blocks_community_header_links_locales" CASCADE;
  DROP TABLE "_regional_communities_v_blocks_text_section" CASCADE;
  DROP TABLE "_regional_communities_v_blocks_text_section_locales" CASCADE;
  DROP TABLE "_regional_communities_v_blocks_pictures_items" CASCADE;
  DROP TABLE "_regional_communities_v_blocks_pictures_items_locales" CASCADE;
  DROP TABLE "_regional_communities_v_blocks_pictures" CASCADE;
  DROP TABLE "_regional_communities_v_blocks_pictures_locales" CASCADE;
  DROP TABLE "_regional_communities_v_blocks_key_figures_items" CASCADE;
  DROP TABLE "_regional_communities_v_blocks_key_figures_items_locales" CASCADE;
  DROP TABLE "_regional_communities_v_blocks_key_figures" CASCADE;
  DROP TABLE "_regional_communities_v_blocks_key_figures_locales" CASCADE;
  DROP TABLE "_regional_communities_v_blocks_chart_annotations" CASCADE;
  DROP TABLE "_regional_communities_v_blocks_chart" CASCADE;
  DROP TABLE "_regional_communities_v_blocks_chart_locales" CASCADE;
  DROP TABLE "_regional_communities_v_blocks_data_table" CASCADE;
  DROP TABLE "_regional_communities_v_blocks_data_table_locales" CASCADE;
  DROP TABLE "_regional_communities_v_blocks_community_header_2_links" CASCADE;
  DROP TABLE "_regional_communities_v_blocks_text_section_2" CASCADE;
  DROP TABLE "_regional_communities_v_blocks_pictures_2_items" CASCADE;
  DROP TABLE "_regional_communities_v_blocks_pictures_2" CASCADE;
  DROP TABLE "_regional_communities_v_blocks_key_figures_2_items" CASCADE;
  DROP TABLE "_regional_communities_v_blocks_key_figures_2" CASCADE;
  DROP TABLE "_regional_communities_v_blocks_chart_2_annotations" CASCADE;
  DROP TABLE "_regional_communities_v_blocks_chart_2" CASCADE;
  DROP TABLE "_regional_communities_v_blocks_data_table_2" CASCADE;
  DROP TABLE "special_communities_blocks_community_header_links" CASCADE;
  DROP TABLE "special_communities_blocks_community_header_links_locales" CASCADE;
  DROP TABLE "special_communities_blocks_community_header" CASCADE;
  DROP TABLE "special_communities_blocks_community_header_locales" CASCADE;
  DROP TABLE "special_communities_blocks_hero1_links" CASCADE;
  DROP TABLE "special_communities_blocks_hero1_links_locales" CASCADE;
  DROP TABLE "special_communities_blocks_hero1" CASCADE;
  DROP TABLE "special_communities_blocks_hero1_locales" CASCADE;
  DROP TABLE "special_communities_blocks_hero2_links" CASCADE;
  DROP TABLE "special_communities_blocks_hero2_links_locales" CASCADE;
  DROP TABLE "special_communities_blocks_hero2" CASCADE;
  DROP TABLE "special_communities_blocks_hero2_locales" CASCADE;
  DROP TABLE "special_communities_blocks_section_header" CASCADE;
  DROP TABLE "special_communities_blocks_section_header_locales" CASCADE;
  DROP TABLE "special_communities_blocks_split_content" CASCADE;
  DROP TABLE "special_communities_blocks_split_content_locales" CASCADE;
  DROP TABLE "special_communities_blocks_split_image" CASCADE;
  DROP TABLE "special_communities_blocks_split_image_locales" CASCADE;
  DROP TABLE "special_communities_blocks_split_row" CASCADE;
  DROP TABLE "special_communities_blocks_split_row_locales" CASCADE;
  DROP TABLE "special_communities_blocks_text_section" CASCADE;
  DROP TABLE "special_communities_blocks_text_section_locales" CASCADE;
  DROP TABLE "special_communities_blocks_pictures_items" CASCADE;
  DROP TABLE "special_communities_blocks_pictures_items_locales" CASCADE;
  DROP TABLE "special_communities_blocks_pictures" CASCADE;
  DROP TABLE "special_communities_blocks_pictures_locales" CASCADE;
  DROP TABLE "special_communities_blocks_carousel1_images" CASCADE;
  DROP TABLE "special_communities_blocks_carousel1_images_locales" CASCADE;
  DROP TABLE "special_communities_blocks_carousel1" CASCADE;
  DROP TABLE "special_communities_blocks_carousel1_locales" CASCADE;
  DROP TABLE "special_communities_blocks_timeline_row_timelines" CASCADE;
  DROP TABLE "special_communities_blocks_timeline_row_timelines_locales" CASCADE;
  DROP TABLE "special_communities_blocks_timeline_row" CASCADE;
  DROP TABLE "special_communities_blocks_timeline_row_locales" CASCADE;
  DROP TABLE "special_communities_blocks_faqs_faqs" CASCADE;
  DROP TABLE "special_communities_blocks_faqs_faqs_locales" CASCADE;
  DROP TABLE "special_communities_blocks_faqs" CASCADE;
  DROP TABLE "special_communities_blocks_faqs_locales" CASCADE;
  DROP TABLE "special_communities_blocks_content_feed_kinds" CASCADE;
  DROP TABLE "special_communities_blocks_content_feed_filters_regions" CASCADE;
  DROP TABLE "special_communities_blocks_content_feed" CASCADE;
  DROP TABLE "special_communities_blocks_content_feed_locales" CASCADE;
  DROP TABLE "special_communities_blocks_key_figures_items" CASCADE;
  DROP TABLE "special_communities_blocks_key_figures_items_locales" CASCADE;
  DROP TABLE "special_communities_blocks_key_figures" CASCADE;
  DROP TABLE "special_communities_blocks_key_figures_locales" CASCADE;
  DROP TABLE "special_communities_blocks_chart_annotations" CASCADE;
  DROP TABLE "special_communities_blocks_chart" CASCADE;
  DROP TABLE "special_communities_blocks_chart_locales" CASCADE;
  DROP TABLE "special_communities_blocks_data_table" CASCADE;
  DROP TABLE "special_communities_blocks_data_table_locales" CASCADE;
  DROP TABLE "special_communities_blocks_events_calendar" CASCADE;
  DROP TABLE "special_communities_blocks_events_calendar_locales" CASCADE;
  DROP TABLE "special_communities_blocks_people_widget" CASCADE;
  DROP TABLE "special_communities_blocks_people_widget_locales" CASCADE;
  DROP TABLE "special_communities_blocks_grid_card" CASCADE;
  DROP TABLE "special_communities_blocks_grid_card_locales" CASCADE;
  DROP TABLE "special_communities_blocks_grid_agenda" CASCADE;
  DROP TABLE "special_communities_blocks_grid_news" CASCADE;
  DROP TABLE "special_communities_blocks_grid_news_locales" CASCADE;
  DROP TABLE "special_communities_blocks_grid_row" CASCADE;
  DROP TABLE "special_communities_blocks_grid_row_locales" CASCADE;
  DROP TABLE "special_communities_blocks_region_map" CASCADE;
  DROP TABLE "special_communities_blocks_region_map_locales" CASCADE;
  DROP TABLE "special_communities_blocks_community_carousel" CASCADE;
  DROP TABLE "special_communities_blocks_community_carousel_locales" CASCADE;
  DROP TABLE "special_communities_blocks_atlas_embed" CASCADE;
  DROP TABLE "special_communities_blocks_atlas_embed_locales" CASCADE;
  DROP TABLE "special_communities_blocks_cta1_links" CASCADE;
  DROP TABLE "special_communities_blocks_cta1_links_locales" CASCADE;
  DROP TABLE "special_communities_blocks_cta1" CASCADE;
  DROP TABLE "special_communities_blocks_cta1_locales" CASCADE;
  DROP TABLE "special_communities_blocks_submit_story_banner" CASCADE;
  DROP TABLE "special_communities_blocks_submit_story_banner_locales" CASCADE;
  DROP TABLE "special_communities_blocks_form_newsletter" CASCADE;
  DROP TABLE "special_communities_blocks_form_newsletter_locales" CASCADE;
  DROP TABLE "special_communities_blocks_logo_cloud1_images" CASCADE;
  DROP TABLE "special_communities_blocks_logo_cloud1_images_locales" CASCADE;
  DROP TABLE "special_communities_blocks_logo_cloud1" CASCADE;
  DROP TABLE "special_communities_blocks_logo_cloud1_locales" CASCADE;
  DROP TABLE "special_communities_blocks_carousel2" CASCADE;
  DROP TABLE "special_communities_blocks_carousel2_locales" CASCADE;
  DROP TABLE "special_communities_blocks_community_header_2_links" CASCADE;
  DROP TABLE "special_communities_blocks_community_header_2" CASCADE;
  DROP TABLE "special_communities_blocks_hero1_2_links" CASCADE;
  DROP TABLE "special_communities_blocks_hero1_2" CASCADE;
  DROP TABLE "special_communities_blocks_hero2_2_links" CASCADE;
  DROP TABLE "special_communities_blocks_hero2_2" CASCADE;
  DROP TABLE "special_communities_blocks_section_header_2" CASCADE;
  DROP TABLE "special_communities_blocks_split_content_2" CASCADE;
  DROP TABLE "special_communities_blocks_split_image_2" CASCADE;
  DROP TABLE "special_communities_blocks_split_row_2" CASCADE;
  DROP TABLE "special_communities_blocks_text_section_2" CASCADE;
  DROP TABLE "special_communities_blocks_pictures_2_items" CASCADE;
  DROP TABLE "special_communities_blocks_pictures_2" CASCADE;
  DROP TABLE "special_communities_blocks_carousel1_2_images" CASCADE;
  DROP TABLE "special_communities_blocks_carousel1_2" CASCADE;
  DROP TABLE "special_communities_blocks_timeline_row_2_timelines" CASCADE;
  DROP TABLE "special_communities_blocks_timeline_row_2" CASCADE;
  DROP TABLE "special_communities_blocks_faqs_2_faqs" CASCADE;
  DROP TABLE "special_communities_blocks_faqs_2" CASCADE;
  DROP TABLE "special_communities_blocks_content_feed_2_kinds" CASCADE;
  DROP TABLE "special_communities_blocks_content_feed_2_filters_regions" CASCADE;
  DROP TABLE "special_communities_blocks_content_feed_2" CASCADE;
  DROP TABLE "special_communities_blocks_key_figures_2_items" CASCADE;
  DROP TABLE "special_communities_blocks_key_figures_2" CASCADE;
  DROP TABLE "special_communities_blocks_chart_2_annotations" CASCADE;
  DROP TABLE "special_communities_blocks_chart_2" CASCADE;
  DROP TABLE "special_communities_blocks_data_table_2" CASCADE;
  DROP TABLE "special_communities_blocks_events_calendar_2" CASCADE;
  DROP TABLE "special_communities_blocks_people_widget_2" CASCADE;
  DROP TABLE "special_communities_blocks_grid_card_2" CASCADE;
  DROP TABLE "special_communities_blocks_grid_agenda_2" CASCADE;
  DROP TABLE "special_communities_blocks_grid_news_2" CASCADE;
  DROP TABLE "special_communities_blocks_grid_row_2" CASCADE;
  DROP TABLE "special_communities_blocks_region_map_2" CASCADE;
  DROP TABLE "special_communities_blocks_community_carousel_2" CASCADE;
  DROP TABLE "special_communities_blocks_atlas_embed_2" CASCADE;
  DROP TABLE "special_communities_blocks_cta1_2_links" CASCADE;
  DROP TABLE "special_communities_blocks_cta1_2" CASCADE;
  DROP TABLE "special_communities_blocks_submit_story_banner_2" CASCADE;
  DROP TABLE "special_communities_blocks_form_newsletter_2" CASCADE;
  DROP TABLE "special_communities_blocks_logo_cloud1_2_images" CASCADE;
  DROP TABLE "special_communities_blocks_logo_cloud1_2" CASCADE;
  DROP TABLE "special_communities_blocks_carousel2_2" CASCADE;
  DROP TABLE "special_communities" CASCADE;
  DROP TABLE "special_communities_locales" CASCADE;
  DROP TABLE "special_communities_rels" CASCADE;
  DROP TABLE "_special_communities_v_blocks_community_header_links" CASCADE;
  DROP TABLE "_special_communities_v_blocks_community_header_links_locales" CASCADE;
  DROP TABLE "_special_communities_v_blocks_community_header" CASCADE;
  DROP TABLE "_special_communities_v_blocks_community_header_locales" CASCADE;
  DROP TABLE "_special_communities_v_blocks_hero1_links" CASCADE;
  DROP TABLE "_special_communities_v_blocks_hero1_links_locales" CASCADE;
  DROP TABLE "_special_communities_v_blocks_hero1" CASCADE;
  DROP TABLE "_special_communities_v_blocks_hero1_locales" CASCADE;
  DROP TABLE "_special_communities_v_blocks_hero2_links" CASCADE;
  DROP TABLE "_special_communities_v_blocks_hero2_links_locales" CASCADE;
  DROP TABLE "_special_communities_v_blocks_hero2" CASCADE;
  DROP TABLE "_special_communities_v_blocks_hero2_locales" CASCADE;
  DROP TABLE "_special_communities_v_blocks_section_header" CASCADE;
  DROP TABLE "_special_communities_v_blocks_section_header_locales" CASCADE;
  DROP TABLE "_special_communities_v_blocks_split_content" CASCADE;
  DROP TABLE "_special_communities_v_blocks_split_content_locales" CASCADE;
  DROP TABLE "_special_communities_v_blocks_split_image" CASCADE;
  DROP TABLE "_special_communities_v_blocks_split_image_locales" CASCADE;
  DROP TABLE "_special_communities_v_blocks_split_row" CASCADE;
  DROP TABLE "_special_communities_v_blocks_split_row_locales" CASCADE;
  DROP TABLE "_special_communities_v_blocks_text_section" CASCADE;
  DROP TABLE "_special_communities_v_blocks_text_section_locales" CASCADE;
  DROP TABLE "_special_communities_v_blocks_pictures_items" CASCADE;
  DROP TABLE "_special_communities_v_blocks_pictures_items_locales" CASCADE;
  DROP TABLE "_special_communities_v_blocks_pictures" CASCADE;
  DROP TABLE "_special_communities_v_blocks_pictures_locales" CASCADE;
  DROP TABLE "_special_communities_v_blocks_carousel1_images" CASCADE;
  DROP TABLE "_special_communities_v_blocks_carousel1_images_locales" CASCADE;
  DROP TABLE "_special_communities_v_blocks_carousel1" CASCADE;
  DROP TABLE "_special_communities_v_blocks_carousel1_locales" CASCADE;
  DROP TABLE "_special_communities_v_blocks_timeline_row_timelines" CASCADE;
  DROP TABLE "_special_communities_v_blocks_timeline_row_timelines_locales" CASCADE;
  DROP TABLE "_special_communities_v_blocks_timeline_row" CASCADE;
  DROP TABLE "_special_communities_v_blocks_timeline_row_locales" CASCADE;
  DROP TABLE "_special_communities_v_blocks_faqs_faqs" CASCADE;
  DROP TABLE "_special_communities_v_blocks_faqs_faqs_locales" CASCADE;
  DROP TABLE "_special_communities_v_blocks_faqs" CASCADE;
  DROP TABLE "_special_communities_v_blocks_faqs_locales" CASCADE;
  DROP TABLE "_special_communities_v_blocks_content_feed_kinds" CASCADE;
  DROP TABLE "_special_communities_v_blocks_content_feed_filters_regions" CASCADE;
  DROP TABLE "_special_communities_v_blocks_content_feed" CASCADE;
  DROP TABLE "_special_communities_v_blocks_content_feed_locales" CASCADE;
  DROP TABLE "_special_communities_v_blocks_key_figures_items" CASCADE;
  DROP TABLE "_special_communities_v_blocks_key_figures_items_locales" CASCADE;
  DROP TABLE "_special_communities_v_blocks_key_figures" CASCADE;
  DROP TABLE "_special_communities_v_blocks_key_figures_locales" CASCADE;
  DROP TABLE "_special_communities_v_blocks_chart_annotations" CASCADE;
  DROP TABLE "_special_communities_v_blocks_chart" CASCADE;
  DROP TABLE "_special_communities_v_blocks_chart_locales" CASCADE;
  DROP TABLE "_special_communities_v_blocks_data_table" CASCADE;
  DROP TABLE "_special_communities_v_blocks_data_table_locales" CASCADE;
  DROP TABLE "_special_communities_v_blocks_events_calendar" CASCADE;
  DROP TABLE "_special_communities_v_blocks_events_calendar_locales" CASCADE;
  DROP TABLE "_special_communities_v_blocks_people_widget" CASCADE;
  DROP TABLE "_special_communities_v_blocks_people_widget_locales" CASCADE;
  DROP TABLE "_special_communities_v_blocks_grid_card" CASCADE;
  DROP TABLE "_special_communities_v_blocks_grid_card_locales" CASCADE;
  DROP TABLE "_special_communities_v_blocks_grid_agenda" CASCADE;
  DROP TABLE "_special_communities_v_blocks_grid_news" CASCADE;
  DROP TABLE "_special_communities_v_blocks_grid_news_locales" CASCADE;
  DROP TABLE "_special_communities_v_blocks_grid_row" CASCADE;
  DROP TABLE "_special_communities_v_blocks_grid_row_locales" CASCADE;
  DROP TABLE "_special_communities_v_blocks_region_map" CASCADE;
  DROP TABLE "_special_communities_v_blocks_region_map_locales" CASCADE;
  DROP TABLE "_special_communities_v_blocks_community_carousel" CASCADE;
  DROP TABLE "_special_communities_v_blocks_community_carousel_locales" CASCADE;
  DROP TABLE "_special_communities_v_blocks_atlas_embed" CASCADE;
  DROP TABLE "_special_communities_v_blocks_atlas_embed_locales" CASCADE;
  DROP TABLE "_special_communities_v_blocks_cta1_links" CASCADE;
  DROP TABLE "_special_communities_v_blocks_cta1_links_locales" CASCADE;
  DROP TABLE "_special_communities_v_blocks_cta1" CASCADE;
  DROP TABLE "_special_communities_v_blocks_cta1_locales" CASCADE;
  DROP TABLE "_special_communities_v_blocks_submit_story_banner" CASCADE;
  DROP TABLE "_special_communities_v_blocks_submit_story_banner_locales" CASCADE;
  DROP TABLE "_special_communities_v_blocks_form_newsletter" CASCADE;
  DROP TABLE "_special_communities_v_blocks_form_newsletter_locales" CASCADE;
  DROP TABLE "_special_communities_v_blocks_logo_cloud1_images" CASCADE;
  DROP TABLE "_special_communities_v_blocks_logo_cloud1_images_locales" CASCADE;
  DROP TABLE "_special_communities_v_blocks_logo_cloud1" CASCADE;
  DROP TABLE "_special_communities_v_blocks_logo_cloud1_locales" CASCADE;
  DROP TABLE "_special_communities_v_blocks_carousel2" CASCADE;
  DROP TABLE "_special_communities_v_blocks_carousel2_locales" CASCADE;
  DROP TABLE "_special_communities_v_blocks_community_header_2_links" CASCADE;
  DROP TABLE "_special_communities_v_blocks_community_header_2" CASCADE;
  DROP TABLE "_special_communities_v_blocks_hero1_2_links" CASCADE;
  DROP TABLE "_special_communities_v_blocks_hero1_2" CASCADE;
  DROP TABLE "_special_communities_v_blocks_hero2_2_links" CASCADE;
  DROP TABLE "_special_communities_v_blocks_hero2_2" CASCADE;
  DROP TABLE "_special_communities_v_blocks_section_header_2" CASCADE;
  DROP TABLE "_special_communities_v_blocks_split_content_2" CASCADE;
  DROP TABLE "_special_communities_v_blocks_split_image_2" CASCADE;
  DROP TABLE "_special_communities_v_blocks_split_row_2" CASCADE;
  DROP TABLE "_special_communities_v_blocks_text_section_2" CASCADE;
  DROP TABLE "_special_communities_v_blocks_pictures_2_items" CASCADE;
  DROP TABLE "_special_communities_v_blocks_pictures_2" CASCADE;
  DROP TABLE "_special_communities_v_blocks_carousel1_2_images" CASCADE;
  DROP TABLE "_special_communities_v_blocks_carousel1_2" CASCADE;
  DROP TABLE "_special_communities_v_blocks_timeline_row_2_timelines" CASCADE;
  DROP TABLE "_special_communities_v_blocks_timeline_row_2" CASCADE;
  DROP TABLE "_special_communities_v_blocks_faqs_2_faqs" CASCADE;
  DROP TABLE "_special_communities_v_blocks_faqs_2" CASCADE;
  DROP TABLE "_special_communities_v_blocks_content_feed_2_kinds" CASCADE;
  DROP TABLE "_special_communities_v_blocks_content_feed_2_filters_regions" CASCADE;
  DROP TABLE "_special_communities_v_blocks_content_feed_2" CASCADE;
  DROP TABLE "_special_communities_v_blocks_key_figures_2_items" CASCADE;
  DROP TABLE "_special_communities_v_blocks_key_figures_2" CASCADE;
  DROP TABLE "_special_communities_v_blocks_chart_2_annotations" CASCADE;
  DROP TABLE "_special_communities_v_blocks_chart_2" CASCADE;
  DROP TABLE "_special_communities_v_blocks_data_table_2" CASCADE;
  DROP TABLE "_special_communities_v_blocks_events_calendar_2" CASCADE;
  DROP TABLE "_special_communities_v_blocks_people_widget_2" CASCADE;
  DROP TABLE "_special_communities_v_blocks_grid_card_2" CASCADE;
  DROP TABLE "_special_communities_v_blocks_grid_agenda_2" CASCADE;
  DROP TABLE "_special_communities_v_blocks_grid_news_2" CASCADE;
  DROP TABLE "_special_communities_v_blocks_grid_row_2" CASCADE;
  DROP TABLE "_special_communities_v_blocks_region_map_2" CASCADE;
  DROP TABLE "_special_communities_v_blocks_community_carousel_2" CASCADE;
  DROP TABLE "_special_communities_v_blocks_atlas_embed_2" CASCADE;
  DROP TABLE "_special_communities_v_blocks_cta1_2_links" CASCADE;
  DROP TABLE "_special_communities_v_blocks_cta1_2" CASCADE;
  DROP TABLE "_special_communities_v_blocks_submit_story_banner_2" CASCADE;
  DROP TABLE "_special_communities_v_blocks_form_newsletter_2" CASCADE;
  DROP TABLE "_special_communities_v_blocks_logo_cloud1_2_images" CASCADE;
  DROP TABLE "_special_communities_v_blocks_logo_cloud1_2" CASCADE;
  DROP TABLE "_special_communities_v_blocks_carousel2_2" CASCADE;
  DROP TABLE "_special_communities_v" CASCADE;
  DROP TABLE "_special_communities_v_locales" CASCADE;
  DROP TABLE "_special_communities_v_rels" CASCADE;
  DROP TABLE "homepage_blocks_text_section" CASCADE;
  DROP TABLE "homepage_blocks_text_section_locales" CASCADE;
  DROP TABLE "homepage_blocks_pictures_items" CASCADE;
  DROP TABLE "homepage_blocks_pictures_items_locales" CASCADE;
  DROP TABLE "homepage_blocks_pictures" CASCADE;
  DROP TABLE "homepage_blocks_pictures_locales" CASCADE;
  DROP TABLE "homepage_blocks_key_figures_items" CASCADE;
  DROP TABLE "homepage_blocks_key_figures_items_locales" CASCADE;
  DROP TABLE "homepage_blocks_key_figures" CASCADE;
  DROP TABLE "homepage_blocks_key_figures_locales" CASCADE;
  DROP TABLE "homepage_blocks_chart_annotations" CASCADE;
  DROP TABLE "homepage_blocks_chart" CASCADE;
  DROP TABLE "homepage_blocks_chart_locales" CASCADE;
  DROP TABLE "homepage_blocks_data_table" CASCADE;
  DROP TABLE "homepage_blocks_data_table_locales" CASCADE;
  DROP TABLE "homepage_blocks_text_section_2" CASCADE;
  DROP TABLE "homepage_blocks_pictures_2_items" CASCADE;
  DROP TABLE "homepage_blocks_pictures_2" CASCADE;
  DROP TABLE "homepage_blocks_key_figures_2_items" CASCADE;
  DROP TABLE "homepage_blocks_key_figures_2" CASCADE;
  DROP TABLE "homepage_blocks_chart_2_annotations" CASCADE;
  DROP TABLE "homepage_blocks_chart_2" CASCADE;
  DROP TABLE "homepage_blocks_data_table_2" CASCADE;
  DROP TABLE "_homepage_v_blocks_text_section" CASCADE;
  DROP TABLE "_homepage_v_blocks_text_section_locales" CASCADE;
  DROP TABLE "_homepage_v_blocks_pictures_items" CASCADE;
  DROP TABLE "_homepage_v_blocks_pictures_items_locales" CASCADE;
  DROP TABLE "_homepage_v_blocks_pictures" CASCADE;
  DROP TABLE "_homepage_v_blocks_pictures_locales" CASCADE;
  DROP TABLE "_homepage_v_blocks_key_figures_items" CASCADE;
  DROP TABLE "_homepage_v_blocks_key_figures_items_locales" CASCADE;
  DROP TABLE "_homepage_v_blocks_key_figures" CASCADE;
  DROP TABLE "_homepage_v_blocks_key_figures_locales" CASCADE;
  DROP TABLE "_homepage_v_blocks_chart_annotations" CASCADE;
  DROP TABLE "_homepage_v_blocks_chart" CASCADE;
  DROP TABLE "_homepage_v_blocks_chart_locales" CASCADE;
  DROP TABLE "_homepage_v_blocks_data_table" CASCADE;
  DROP TABLE "_homepage_v_blocks_data_table_locales" CASCADE;
  DROP TABLE "_homepage_v_blocks_text_section_2" CASCADE;
  DROP TABLE "_homepage_v_blocks_pictures_2_items" CASCADE;
  DROP TABLE "_homepage_v_blocks_pictures_2" CASCADE;
  DROP TABLE "_homepage_v_blocks_key_figures_2_items" CASCADE;
  DROP TABLE "_homepage_v_blocks_key_figures_2" CASCADE;
  DROP TABLE "_homepage_v_blocks_chart_2_annotations" CASCADE;
  DROP TABLE "_homepage_v_blocks_chart_2" CASCADE;
  DROP TABLE "_homepage_v_blocks_data_table_2" CASCADE;
  ALTER TABLE "regional_communities_blocks_community_header" DROP CONSTRAINT "regional_communities_blocks_community_header_image_asset_id_media_id_fk";
  
  ALTER TABLE "regional_communities_blocks_community_header_2" DROP CONSTRAINT "regional_communities_blocks_community_header_2_image_asset_id_media_id_fk";
  
  ALTER TABLE "_regional_communities_v_blocks_community_header" DROP CONSTRAINT "_regional_communities_v_blocks_community_header_image_asset_id_media_id_fk";
  
  ALTER TABLE "_regional_communities_v_blocks_community_header_2" DROP CONSTRAINT "_regional_communities_v_blocks_community_header_2_image_asset_id_media_id_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_special_communities_fk";
  
  DROP INDEX "regional_communities_blocks_community_header_image_image_idx";
  DROP INDEX "regional_communities_blocks_community_header_2_image_ima_idx";
  DROP INDEX "_regional_communities_v_blocks_community_header_image_im_idx";
  DROP INDEX "_regional_communities_v_blocks_community_header_2_image__idx";
  DROP INDEX "payload_locked_documents_rels_special_communities_id_idx";
  ALTER TABLE "pages_blocks_content_feed" DROP COLUMN "empty_title";
  ALTER TABLE "pages_blocks_content_feed" DROP COLUMN "empty_text";
  ALTER TABLE "pages_blocks_content_feed_2_locales" DROP COLUMN "empty_title";
  ALTER TABLE "pages_blocks_content_feed_2_locales" DROP COLUMN "empty_text";
  ALTER TABLE "_pages_v_blocks_content_feed" DROP COLUMN "empty_title";
  ALTER TABLE "_pages_v_blocks_content_feed" DROP COLUMN "empty_text";
  ALTER TABLE "_pages_v_blocks_content_feed_2_locales" DROP COLUMN "empty_title";
  ALTER TABLE "_pages_v_blocks_content_feed_2_locales" DROP COLUMN "empty_text";
  ALTER TABLE "regional_communities_blocks_community_header" DROP COLUMN "image_asset_id";
  ALTER TABLE "regional_communities_blocks_community_header" DROP COLUMN "accent";
  ALTER TABLE "regional_communities_blocks_community_header" DROP COLUMN "show_numbers";
  ALTER TABLE "regional_communities_blocks_community_header_locales" DROP COLUMN "kicker";
  ALTER TABLE "regional_communities_blocks_community_header_locales" DROP COLUMN "title";
  ALTER TABLE "regional_communities_blocks_community_header_locales" DROP COLUMN "image_alt";
  ALTER TABLE "regional_communities_blocks_content_feed_locales" DROP COLUMN "empty_title";
  ALTER TABLE "regional_communities_blocks_content_feed_locales" DROP COLUMN "empty_text";
  ALTER TABLE "regional_communities_blocks_community_header_2" DROP COLUMN "kicker";
  ALTER TABLE "regional_communities_blocks_community_header_2" DROP COLUMN "title";
  ALTER TABLE "regional_communities_blocks_community_header_2" DROP COLUMN "image_asset_id";
  ALTER TABLE "regional_communities_blocks_community_header_2" DROP COLUMN "image_alt";
  ALTER TABLE "regional_communities_blocks_community_header_2" DROP COLUMN "accent";
  ALTER TABLE "regional_communities_blocks_community_header_2" DROP COLUMN "show_numbers";
  ALTER TABLE "regional_communities_blocks_content_feed_2" DROP COLUMN "empty_title";
  ALTER TABLE "regional_communities_blocks_content_feed_2" DROP COLUMN "empty_text";
  ALTER TABLE "_regional_communities_v_blocks_community_header" DROP COLUMN "image_asset_id";
  ALTER TABLE "_regional_communities_v_blocks_community_header" DROP COLUMN "accent";
  ALTER TABLE "_regional_communities_v_blocks_community_header" DROP COLUMN "show_numbers";
  ALTER TABLE "_regional_communities_v_blocks_community_header_locales" DROP COLUMN "kicker";
  ALTER TABLE "_regional_communities_v_blocks_community_header_locales" DROP COLUMN "title";
  ALTER TABLE "_regional_communities_v_blocks_community_header_locales" DROP COLUMN "image_alt";
  ALTER TABLE "_regional_communities_v_blocks_content_feed_locales" DROP COLUMN "empty_title";
  ALTER TABLE "_regional_communities_v_blocks_content_feed_locales" DROP COLUMN "empty_text";
  ALTER TABLE "_regional_communities_v_blocks_community_header_2" DROP COLUMN "kicker";
  ALTER TABLE "_regional_communities_v_blocks_community_header_2" DROP COLUMN "title";
  ALTER TABLE "_regional_communities_v_blocks_community_header_2" DROP COLUMN "image_asset_id";
  ALTER TABLE "_regional_communities_v_blocks_community_header_2" DROP COLUMN "image_alt";
  ALTER TABLE "_regional_communities_v_blocks_community_header_2" DROP COLUMN "accent";
  ALTER TABLE "_regional_communities_v_blocks_community_header_2" DROP COLUMN "show_numbers";
  ALTER TABLE "_regional_communities_v_blocks_content_feed_2" DROP COLUMN "empty_title";
  ALTER TABLE "_regional_communities_v_blocks_content_feed_2" DROP COLUMN "empty_text";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "special_communities_id";
  ALTER TABLE "homepage_blocks_content_feed_locales" DROP COLUMN "empty_title";
  ALTER TABLE "homepage_blocks_content_feed_locales" DROP COLUMN "empty_text";
  ALTER TABLE "homepage_blocks_content_feed_2" DROP COLUMN "empty_title";
  ALTER TABLE "homepage_blocks_content_feed_2" DROP COLUMN "empty_text";
  ALTER TABLE "_homepage_v_blocks_content_feed_locales" DROP COLUMN "empty_title";
  ALTER TABLE "_homepage_v_blocks_content_feed_locales" DROP COLUMN "empty_text";
  ALTER TABLE "_homepage_v_blocks_content_feed_2" DROP COLUMN "empty_title";
  ALTER TABLE "_homepage_v_blocks_content_feed_2" DROP COLUMN "empty_text";
  DROP TYPE "public"."enum_pages_blocks_text_section_width";
  DROP TYPE "public"."enum_pages_blocks_pictures_layout";
  DROP TYPE "public"."enum_pages_blocks_chart_chart_type";
  DROP TYPE "public"."enum_pages_blocks_text_section_2_width";
  DROP TYPE "public"."enum_pages_blocks_pictures_2_layout";
  DROP TYPE "public"."enum_pages_blocks_chart_2_chart_type";
  DROP TYPE "public"."enum__pages_v_blocks_text_section_width";
  DROP TYPE "public"."enum__pages_v_blocks_pictures_layout";
  DROP TYPE "public"."enum__pages_v_blocks_chart_chart_type";
  DROP TYPE "public"."enum__pages_v_blocks_text_section_2_width";
  DROP TYPE "public"."enum__pages_v_blocks_pictures_2_layout";
  DROP TYPE "public"."enum__pages_v_blocks_chart_2_chart_type";
  DROP TYPE "public"."enum_regional_communities_blocks_community_header_accent";
  DROP TYPE "public"."enum_regional_communities_blocks_text_section_width";
  DROP TYPE "public"."enum_regional_communities_blocks_text_section_chap_1088cvw";
  DROP TYPE "public"."enum_regional_communities_blocks_pictures_layout";
  DROP TYPE "public"."enum_regional_communities_blocks_pictures_chapter_chapter_kind";
  DROP TYPE "public"."enum_regional_communities_blocks_key_figures_chapt_1arsqae";
  DROP TYPE "public"."enum_regional_communities_blocks_chart_chart_type";
  DROP TYPE "public"."enum_regional_communities_blocks_chart_chapter_chapter_kind";
  DROP TYPE "public"."enum_regional_communities_blocks_data_table_chapte_10d2ghk";
  DROP TYPE "public"."enum_regional_communities_blocks_community_header_2_accent";
  DROP TYPE "public"."enum_regional_communities_blocks_text_section_2_width";
  DROP TYPE "public"."enum_regional_communities_blocks_text_section_2_ch_xx736j";
  DROP TYPE "public"."enum_regional_communities_blocks_pictures_2_layout";
  DROP TYPE "public"."enum_regional_communities_blocks_pictures_2_chapte_t6s4lr";
  DROP TYPE "public"."enum_regional_communities_blocks_key_figures_2_cha_1e0wp6t";
  DROP TYPE "public"."enum_regional_communities_blocks_chart_2_chart_type";
  DROP TYPE "public"."enum_regional_communities_blocks_chart_2_chapter_chapter_kind";
  DROP TYPE "public"."enum_regional_communities_blocks_data_table_2_chap_1cs4fr3";
  DROP TYPE "public"."enum__regional_communities_v_blocks_community_header_accent";
  DROP TYPE "public"."enum__regional_communities_v_blocks_text_section_width";
  DROP TYPE "public"."enum__regional_communities_v_blocks_text_section_c_1r0aalm";
  DROP TYPE "public"."enum__regional_communities_v_blocks_pictures_layout";
  DROP TYPE "public"."enum__regional_communities_v_blocks_pictures_chapt_14gaffy";
  DROP TYPE "public"."enum__regional_communities_v_blocks_key_figures_ch_hy52x8";
  DROP TYPE "public"."enum__regional_communities_v_blocks_chart_chart_type";
  DROP TYPE "public"."enum__regional_communities_v_blocks_chart_chapter_chapter_kind";
  DROP TYPE "public"."enum__regional_communities_v_blocks_data_table_cha_1rje7oa";
  DROP TYPE "public"."enum__regional_communities_v_blocks_community_header_2_accent";
  DROP TYPE "public"."enum__regional_communities_v_blocks_text_section_2_width";
  DROP TYPE "public"."enum__regional_communities_v_blocks_text_section_2_xjmgwx";
  DROP TYPE "public"."enum__regional_communities_v_blocks_pictures_2_layout";
  DROP TYPE "public"."enum__regional_communities_v_blocks_pictures_2_cha_1cz77jh";
  DROP TYPE "public"."enum__regional_communities_v_blocks_key_figures_2__1xrby5n";
  DROP TYPE "public"."enum__regional_communities_v_blocks_chart_2_chart_type";
  DROP TYPE "public"."enum__regional_communities_v_blocks_chart_2_chapte_2qdbns";
  DROP TYPE "public"."enum__regional_communities_v_blocks_data_table_2_c_19cpki9";
  DROP TYPE "public"."enum_special_communities_blocks_community_header_accent";
  DROP TYPE "public"."enum_special_communities_blocks_community_header_c_ssfjsk";
  DROP TYPE "public"."enum_special_communities_blocks_hero1_image_position";
  DROP TYPE "public"."enum_special_communities_blocks_hero1_chapter_chapter_kind";
  DROP TYPE "public"."enum_special_communities_blocks_hero2_chapter_chapter_kind";
  DROP TYPE "public"."enum_special_communities_blocks_section_header_section_width";
  DROP TYPE "public"."enum_special_communities_blocks_section_header_stack_align";
  DROP TYPE "public"."enum_special_communities_blocks_section_header_cha_wlu1hi";
  DROP TYPE "public"."enum_special_communities_blocks_split_row_chapter_chapter_kind";
  DROP TYPE "public"."enum_special_communities_blocks_text_section_width";
  DROP TYPE "public"."enum_special_communities_blocks_text_section_chapt_adq6k4";
  DROP TYPE "public"."enum_special_communities_blocks_pictures_layout";
  DROP TYPE "public"."enum_special_communities_blocks_pictures_chapter_chapter_kind";
  DROP TYPE "public"."enum_special_communities_blocks_carousel1_size";
  DROP TYPE "public"."enum_special_communities_blocks_carousel1_indicators";
  DROP TYPE "public"."enum_special_communities_blocks_carousel1_chapter_chapter_kind";
  DROP TYPE "public"."enum_special_communities_blocks_timeline_row_chapt_vwidid";
  DROP TYPE "public"."enum_special_communities_blocks_faqs_chapter_chapter_kind";
  DROP TYPE "public"."enum_special_communities_blocks_content_feed_kinds";
  DROP TYPE "public"."enum_special_communities_blocks_content_feed_filte_1khedty";
  DROP TYPE "public"."enum_special_communities_blocks_content_feed_fill";
  DROP TYPE "public"."enum_special_communities_blocks_content_feed_sort";
  DROP TYPE "public"."enum_special_communities_blocks_content_feed_layout";
  DROP TYPE "public"."enum_special_communities_blocks_content_feed_chapt_1r32k67";
  DROP TYPE "public"."enum_special_communities_blocks_key_figures_chapte_gk2d9q";
  DROP TYPE "public"."enum_special_communities_blocks_chart_chart_type";
  DROP TYPE "public"."enum_special_communities_blocks_chart_chapter_chapter_kind";
  DROP TYPE "public"."enum_special_communities_blocks_data_table_chapter_chapter_kind";
  DROP TYPE "public"."enum_special_communities_blocks_events_calendar_ch_imanid";
  DROP TYPE "public"."enum_special_communities_blocks_people_widget_region";
  DROP TYPE "public"."enum_special_communities_blocks_people_widget_chap_rar4gt";
  DROP TYPE "public"."enum_special_communities_blocks_grid_row_mode";
  DROP TYPE "public"."enum_special_communities_blocks_grid_row_grid_columns";
  DROP TYPE "public"."enum_special_communities_blocks_grid_row_card_variant";
  DROP TYPE "public"."enum_special_communities_blocks_grid_row_chapter_chapter_kind";
  DROP TYPE "public"."enum_special_communities_blocks_region_map_chapter_chapter_kind";
  DROP TYPE "public"."enum_special_communities_blocks_community_carousel_speed";
  DROP TYPE "public"."enum_special_communities_blocks_community_carousel_1sc5q9l";
  DROP TYPE "public"."enum_special_communities_blocks_atlas_embed_region";
  DROP TYPE "public"."enum_special_communities_blocks_atlas_embed_chapte_bgnk4e";
  DROP TYPE "public"."enum_special_communities_blocks_cta1_section_width";
  DROP TYPE "public"."enum_special_communities_blocks_cta1_stack_align";
  DROP TYPE "public"."enum_special_communities_blocks_cta1_chapter_chapter_kind";
  DROP TYPE "public"."enum_special_communities_blocks_submit_story_banne_jjbncy";
  DROP TYPE "public"."enum_special_communities_blocks_form_newsletter_ch_m2ged9";
  DROP TYPE "public"."enum_special_communities_blocks_logo_cloud1_images_org_type";
  DROP TYPE "public"."enum_special_communities_blocks_logo_cloud1_layout";
  DROP TYPE "public"."enum_special_communities_blocks_logo_cloud1_motion_speed";
  DROP TYPE "public"."enum_special_communities_blocks_logo_cloud1_chapte_p2z0gt";
  DROP TYPE "public"."enum_special_communities_blocks_carousel2_chapter_chapter_kind";
  DROP TYPE "public"."enum_special_communities_blocks_community_header_2_accent";
  DROP TYPE "public"."enum_special_communities_blocks_community_header_2_fwover";
  DROP TYPE "public"."enum_special_communities_blocks_hero1_2_image_position";
  DROP TYPE "public"."enum_special_communities_blocks_hero1_2_chapter_chapter_kind";
  DROP TYPE "public"."enum_special_communities_blocks_hero2_2_chapter_chapter_kind";
  DROP TYPE "public"."enum_special_communities_blocks_section_header_2_section_width";
  DROP TYPE "public"."enum_special_communities_blocks_section_header_2_stack_align";
  DROP TYPE "public"."enum_special_communities_blocks_section_header_2_c_1r6ny5x";
  DROP TYPE "public"."enum_special_communities_blocks_split_row_2_chapte_1k0z5t7";
  DROP TYPE "public"."enum_special_communities_blocks_text_section_2_width";
  DROP TYPE "public"."enum_special_communities_blocks_text_section_2_cha_6f0fnn";
  DROP TYPE "public"."enum_special_communities_blocks_pictures_2_layout";
  DROP TYPE "public"."enum_special_communities_blocks_pictures_2_chapter_chapter_kind";
  DROP TYPE "public"."enum_special_communities_blocks_carousel1_2_size";
  DROP TYPE "public"."enum_special_communities_blocks_carousel1_2_indicators";
  DROP TYPE "public"."enum_special_communities_blocks_carousel1_2_chapte_15t9zqd";
  DROP TYPE "public"."enum_special_communities_blocks_timeline_row_2_cha_1f3imsi";
  DROP TYPE "public"."enum_special_communities_blocks_faqs_2_chapter_chapter_kind";
  DROP TYPE "public"."enum_special_communities_blocks_content_feed_2_kinds";
  DROP TYPE "public"."enum_special_communities_blocks_content_feed_2_fil_19ta6q7";
  DROP TYPE "public"."enum_special_communities_blocks_content_feed_2_fill";
  DROP TYPE "public"."enum_special_communities_blocks_content_feed_2_sort";
  DROP TYPE "public"."enum_special_communities_blocks_content_feed_2_layout";
  DROP TYPE "public"."enum_special_communities_blocks_content_feed_2_cha_1fjpnfw";
  DROP TYPE "public"."enum_special_communities_blocks_key_figures_2_chap_15wuju5";
  DROP TYPE "public"."enum_special_communities_blocks_chart_2_chart_type";
  DROP TYPE "public"."enum_special_communities_blocks_chart_2_chapter_chapter_kind";
  DROP TYPE "public"."enum_special_communities_blocks_data_table_2_chapt_18mmhqv";
  DROP TYPE "public"."enum_special_communities_blocks_events_calendar_2__1o7y11e";
  DROP TYPE "public"."enum_special_communities_blocks_people_widget_2_region";
  DROP TYPE "public"."enum_special_communities_blocks_people_widget_2_ch_glyu16";
  DROP TYPE "public"."enum_special_communities_blocks_grid_row_2_mode";
  DROP TYPE "public"."enum_special_communities_blocks_grid_row_2_grid_columns";
  DROP TYPE "public"."enum_special_communities_blocks_grid_row_2_card_variant";
  DROP TYPE "public"."enum_special_communities_blocks_grid_row_2_chapter_chapter_kind";
  DROP TYPE "public"."enum_special_communities_blocks_region_map_2_chapt_1sf3ah";
  DROP TYPE "public"."enum_special_communities_blocks_community_carousel_2_speed";
  DROP TYPE "public"."enum_special_communities_blocks_community_carousel_2081am";
  DROP TYPE "public"."enum_special_communities_blocks_atlas_embed_2_region";
  DROP TYPE "public"."enum_special_communities_blocks_atlas_embed_2_chap_56oyvx";
  DROP TYPE "public"."enum_special_communities_blocks_cta1_2_section_width";
  DROP TYPE "public"."enum_special_communities_blocks_cta1_2_stack_align";
  DROP TYPE "public"."enum_special_communities_blocks_cta1_2_chapter_chapter_kind";
  DROP TYPE "public"."enum_special_communities_blocks_submit_story_banne_1x9hvt";
  DROP TYPE "public"."enum_special_communities_blocks_form_newsletter_2__1mvpmp6";
  DROP TYPE "public"."enum_special_communities_blocks_logo_cloud1_2_images_org_type";
  DROP TYPE "public"."enum_special_communities_blocks_logo_cloud1_2_layout";
  DROP TYPE "public"."enum_special_communities_blocks_logo_cloud1_2_motion_speed";
  DROP TYPE "public"."enum_special_communities_blocks_logo_cloud1_2_chap_jfjwsq";
  DROP TYPE "public"."enum_special_communities_blocks_carousel2_2_chapte_cz797i";
  DROP TYPE "public"."enum_special_communities_status";
  DROP TYPE "public"."enum__special_communities_v_blocks_community_header_accent";
  DROP TYPE "public"."enum__special_communities_v_blocks_community_heade_luts1o";
  DROP TYPE "public"."enum__special_communities_v_blocks_hero1_image_position";
  DROP TYPE "public"."enum__special_communities_v_blocks_hero1_chapter_chapter_kind";
  DROP TYPE "public"."enum__special_communities_v_blocks_hero2_chapter_chapter_kind";
  DROP TYPE "public"."enum__special_communities_v_blocks_section_header_section_width";
  DROP TYPE "public"."enum__special_communities_v_blocks_section_header_stack_align";
  DROP TYPE "public"."enum__special_communities_v_blocks_section_header__1hvsace";
  DROP TYPE "public"."enum__special_communities_v_blocks_split_row_chapt_fot3s4";
  DROP TYPE "public"."enum__special_communities_v_blocks_text_section_width";
  DROP TYPE "public"."enum__special_communities_v_blocks_text_section_ch_1x2rtu4";
  DROP TYPE "public"."enum__special_communities_v_blocks_pictures_layout";
  DROP TYPE "public"."enum__special_communities_v_blocks_pictures_chapte_17sh7so";
  DROP TYPE "public"."enum__special_communities_v_blocks_carousel1_size";
  DROP TYPE "public"."enum__special_communities_v_blocks_carousel1_indicators";
  DROP TYPE "public"."enum__special_communities_v_blocks_carousel1_chapt_1jb29zi";
  DROP TYPE "public"."enum__special_communities_v_blocks_timeline_row_ch_366knx";
  DROP TYPE "public"."enum__special_communities_v_blocks_faqs_chapter_chapter_kind";
  DROP TYPE "public"."enum__special_communities_v_blocks_content_feed_kinds";
  DROP TYPE "public"."enum__special_communities_v_blocks_content_feed_fi_hqvnby";
  DROP TYPE "public"."enum__special_communities_v_blocks_content_feed_fill";
  DROP TYPE "public"."enum__special_communities_v_blocks_content_feed_sort";
  DROP TYPE "public"."enum__special_communities_v_blocks_content_feed_layout";
  DROP TYPE "public"."enum__special_communities_v_blocks_content_feed_ch_1or7asn";
  DROP TYPE "public"."enum__special_communities_v_blocks_key_figures_cha_1kk5odi";
  DROP TYPE "public"."enum__special_communities_v_blocks_chart_chart_type";
  DROP TYPE "public"."enum__special_communities_v_blocks_chart_chapter_chapter_kind";
  DROP TYPE "public"."enum__special_communities_v_blocks_data_table_chap_1fa5obs";
  DROP TYPE "public"."enum__special_communities_v_blocks_events_calendar_mjmi7x";
  DROP TYPE "public"."enum__special_communities_v_blocks_people_widget_region";
  DROP TYPE "public"."enum__special_communities_v_blocks_people_widget_c_q5cumt";
  DROP TYPE "public"."enum__special_communities_v_blocks_grid_row_mode";
  DROP TYPE "public"."enum__special_communities_v_blocks_grid_row_grid_columns";
  DROP TYPE "public"."enum__special_communities_v_blocks_grid_row_card_variant";
  DROP TYPE "public"."enum__special_communities_v_blocks_grid_row_chapte_16dgvec";
  DROP TYPE "public"."enum__special_communities_v_blocks_region_map_chap_1ej4462";
  DROP TYPE "public"."enum__special_communities_v_blocks_community_carousel_speed";
  DROP TYPE "public"."enum__special_communities_v_blocks_community_carou_dcpb0x";
  DROP TYPE "public"."enum__special_communities_v_blocks_atlas_embed_region";
  DROP TYPE "public"."enum__special_communities_v_blocks_atlas_embed_cha_k7oirq";
  DROP TYPE "public"."enum__special_communities_v_blocks_cta1_section_width";
  DROP TYPE "public"."enum__special_communities_v_blocks_cta1_stack_align";
  DROP TYPE "public"."enum__special_communities_v_blocks_cta1_chapter_chapter_kind";
  DROP TYPE "public"."enum__special_communities_v_blocks_submit_story_ba_1j6qjsq";
  DROP TYPE "public"."enum__special_communities_v_blocks_form_newsletter_b9cx0l";
  DROP TYPE "public"."enum__special_communities_v_blocks_logo_cloud1_images_org_type";
  DROP TYPE "public"."enum__special_communities_v_blocks_logo_cloud1_layout";
  DROP TYPE "public"."enum__special_communities_v_blocks_logo_cloud1_motion_speed";
  DROP TYPE "public"."enum__special_communities_v_blocks_logo_cloud1_cha_xw73it";
  DROP TYPE "public"."enum__special_communities_v_blocks_carousel2_chapt_e7ottt";
  DROP TYPE "public"."enum__special_communities_v_blocks_community_header_2_accent";
  DROP TYPE "public"."enum__special_communities_v_blocks_community_heade_1ex1oez";
  DROP TYPE "public"."enum__special_communities_v_blocks_hero1_2_image_position";
  DROP TYPE "public"."enum__special_communities_v_blocks_hero1_2_chapter_chapter_kind";
  DROP TYPE "public"."enum__special_communities_v_blocks_hero2_2_chapter_chapter_kind";
  DROP TYPE "public"."enum__special_communities_v_blocks_section_header__xzuvn5";
  DROP TYPE "public"."enum__special_communities_v_blocks_section_header_2_stack_align";
  DROP TYPE "public"."enum__special_communities_v_blocks_section_header__1a692ot";
  DROP TYPE "public"."enum__special_communities_v_blocks_split_row_2_cha_1firkkz";
  DROP TYPE "public"."enum__special_communities_v_blocks_text_section_2_width";
  DROP TYPE "public"."enum__special_communities_v_blocks_text_section_2__1pjexuz";
  DROP TYPE "public"."enum__special_communities_v_blocks_pictures_2_layout";
  DROP TYPE "public"."enum__special_communities_v_blocks_pictures_2_chap_q4wtfj";
  DROP TYPE "public"."enum__special_communities_v_blocks_carousel1_2_size";
  DROP TYPE "public"."enum__special_communities_v_blocks_carousel1_2_indicators";
  DROP TYPE "public"."enum__special_communities_v_blocks_carousel1_2_cha_15dpfyl";
  DROP TYPE "public"."enum__special_communities_v_blocks_timeline_row_2__9dy4lm";
  DROP TYPE "public"."enum__special_communities_v_blocks_faqs_2_chapter_chapter_kind";
  DROP TYPE "public"."enum__special_communities_v_blocks_content_feed_2_kinds";
  DROP TYPE "public"."enum__special_communities_v_blocks_content_feed_2__i4yfyv";
  DROP TYPE "public"."enum__special_communities_v_blocks_content_feed_2_fill";
  DROP TYPE "public"."enum__special_communities_v_blocks_content_feed_2_sort";
  DROP TYPE "public"."enum__special_communities_v_blocks_content_feed_2_layout";
  DROP TYPE "public"."enum__special_communities_v_blocks_content_feed_2__18xbtb8";
  DROP TYPE "public"."enum__special_communities_v_blocks_key_figures_2_c_1x4z21h";
  DROP TYPE "public"."enum__special_communities_v_blocks_chart_2_chart_type";
  DROP TYPE "public"."enum__special_communities_v_blocks_chart_2_chapter_chapter_kind";
  DROP TYPE "public"."enum__special_communities_v_blocks_data_table_2_ch_pfrn73";
  DROP TYPE "public"."enum__special_communities_v_blocks_events_calendar_mlov1m";
  DROP TYPE "public"."enum__special_communities_v_blocks_people_widget_2_region";
  DROP TYPE "public"."enum__special_communities_v_blocks_people_widget_2_1twh7ma";
  DROP TYPE "public"."enum__special_communities_v_blocks_grid_row_2_mode";
  DROP TYPE "public"."enum__special_communities_v_blocks_grid_row_2_grid_columns";
  DROP TYPE "public"."enum__special_communities_v_blocks_grid_row_2_card_variant";
  DROP TYPE "public"."enum__special_communities_v_blocks_grid_row_2_chap_h8voqr";
  DROP TYPE "public"."enum__special_communities_v_blocks_region_map_2_ch_1ls58b5";
  DROP TYPE "public"."enum__special_communities_v_blocks_community_carousel_2_speed";
  DROP TYPE "public"."enum__special_communities_v_blocks_community_carou_1amgwl2";
  DROP TYPE "public"."enum__special_communities_v_blocks_atlas_embed_2_region";
  DROP TYPE "public"."enum__special_communities_v_blocks_atlas_embed_2_c_1062vn9";
  DROP TYPE "public"."enum__special_communities_v_blocks_cta1_2_section_width";
  DROP TYPE "public"."enum__special_communities_v_blocks_cta1_2_stack_align";
  DROP TYPE "public"."enum__special_communities_v_blocks_cta1_2_chapter_chapter_kind";
  DROP TYPE "public"."enum__special_communities_v_blocks_submit_story_ba_fynlpt";
  DROP TYPE "public"."enum__special_communities_v_blocks_form_newsletter_gnqmjm";
  DROP TYPE "public"."enum__special_communities_v_blocks_logo_cloud1_2_i_m15jrg";
  DROP TYPE "public"."enum__special_communities_v_blocks_logo_cloud1_2_layout";
  DROP TYPE "public"."enum__special_communities_v_blocks_logo_cloud1_2_motion_speed";
  DROP TYPE "public"."enum__special_communities_v_blocks_logo_cloud1_2_c_1lcgggi";
  DROP TYPE "public"."enum__special_communities_v_blocks_carousel2_2_cha_1jeixnq";
  DROP TYPE "public"."enum__special_communities_v_version_status";
  DROP TYPE "public"."enum__special_communities_v_published_locale";
  DROP TYPE "public"."enum_homepage_blocks_text_section_width";
  DROP TYPE "public"."enum_homepage_blocks_pictures_layout";
  DROP TYPE "public"."enum_homepage_blocks_chart_chart_type";
  DROP TYPE "public"."enum_homepage_blocks_text_section_2_width";
  DROP TYPE "public"."enum_homepage_blocks_pictures_2_layout";
  DROP TYPE "public"."enum_homepage_blocks_chart_2_chart_type";
  DROP TYPE "public"."enum__homepage_v_blocks_text_section_width";
  DROP TYPE "public"."enum__homepage_v_blocks_pictures_layout";
  DROP TYPE "public"."enum__homepage_v_blocks_chart_chart_type";
  DROP TYPE "public"."enum__homepage_v_blocks_text_section_2_width";
  DROP TYPE "public"."enum__homepage_v_blocks_pictures_2_layout";
  DROP TYPE "public"."enum__homepage_v_blocks_chart_2_chart_type";`)
}
