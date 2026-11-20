import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_projects_blocks_hero1_image_position" AS ENUM('right', 'left');
  CREATE TYPE "public"."enum_projects_blocks_section_header_section_width" AS ENUM('default', 'narrow');
  CREATE TYPE "public"."enum_projects_blocks_section_header_stack_align" AS ENUM('left', 'center');
  CREATE TYPE "public"."enum_projects_blocks_text_section_width" AS ENUM('reading', 'wide');
  CREATE TYPE "public"."enum_projects_blocks_pictures_layout" AS ENUM('grid', 'feature', 'pair', 'full');
  CREATE TYPE "public"."enum_projects_blocks_carousel1_size" AS ENUM('one', 'two', 'three');
  CREATE TYPE "public"."enum_projects_blocks_carousel1_indicators" AS ENUM('none', 'dots', 'count');
  CREATE TYPE "public"."enum_projects_blocks_content_feed_kinds" AS ENUM('caseStudies', 'newsPosts', 'events', 'livedExperiences', 'researchOutputs', 'agendas');
  CREATE TYPE "public"."enum_projects_blocks_content_feed_filters_filters_regions" AS ENUM('ssa', 'nawa', 'csa', 'esea', 'lac', 'oce', 'enam');
  CREATE TYPE "public"."enum_projects_blocks_content_feed_fill" AS ENUM('automatic', 'automaticWithPicks', 'picksOnly');
  CREATE TYPE "public"."enum_projects_blocks_content_feed_sort" AS ENUM('newest', 'featuredFirst', 'upcomingSoonest', 'myOrder');
  CREATE TYPE "public"."enum_projects_blocks_content_feed_layout" AS ENUM('spotlight', 'grid', 'carousel', 'list');
  CREATE TYPE "public"."enum_projects_blocks_chart_chart_type" AS ENUM('bar', 'groupedBar', 'stackedBar', 'line', 'area', 'pie', 'donut');
  CREATE TYPE "public"."enum_projects_blocks_people_widget_region" AS ENUM('ssa', 'nawa', 'csa', 'esea', 'lac', 'oce', 'enam');
  CREATE TYPE "public"."enum_projects_blocks_grid_row_mode" AS ENUM('manual', 'dynamic-recent', 'dynamic-featured');
  CREATE TYPE "public"."enum_projects_blocks_grid_row_grid_columns" AS ENUM('grid-cols-2', 'grid-cols-3', 'grid-cols-4', 'grid-cols-5');
  CREATE TYPE "public"."enum_projects_blocks_grid_row_card_variant" AS ENUM('classic', 'wide');
  CREATE TYPE "public"."enum_projects_blocks_community_carousel_speed" AS ENUM('calm', 'normal');
  CREATE TYPE "public"."enum_projects_blocks_atlas_embed_region" AS ENUM('ssa', 'nawa', 'csa', 'esea', 'lac', 'oce', 'enam');
  CREATE TYPE "public"."enum_projects_blocks_cta1_section_width" AS ENUM('default', 'narrow');
  CREATE TYPE "public"."enum_projects_blocks_cta1_stack_align" AS ENUM('left', 'center');
  CREATE TYPE "public"."enum_projects_blocks_logo_cloud1_images_org_type" AS ENUM('ngo', 'research', 'university', 'government', 'international', 'company', 'community', 'foundation', 'other');
  CREATE TYPE "public"."enum_projects_blocks_logo_cloud1_layout" AS ENUM('grid', 'carousel', 'marquee');
  CREATE TYPE "public"."enum_projects_blocks_logo_cloud1_motion_speed" AS ENUM('default', 'slow');
  CREATE TYPE "public"."enum_projects_blocks_hero1_2_image_position" AS ENUM('right', 'left');
  CREATE TYPE "public"."enum_projects_blocks_section_header_2_section_width" AS ENUM('default', 'narrow');
  CREATE TYPE "public"."enum_projects_blocks_section_header_2_stack_align" AS ENUM('left', 'center');
  CREATE TYPE "public"."enum_projects_blocks_text_section_2_width" AS ENUM('reading', 'wide');
  CREATE TYPE "public"."enum_projects_blocks_pictures_2_layout" AS ENUM('grid', 'feature', 'pair', 'full');
  CREATE TYPE "public"."enum_projects_blocks_carousel1_2_size" AS ENUM('one', 'two', 'three');
  CREATE TYPE "public"."enum_projects_blocks_carousel1_2_indicators" AS ENUM('none', 'dots', 'count');
  CREATE TYPE "public"."enum_projects_blocks_content_feed_2_kinds" AS ENUM('caseStudies', 'newsPosts', 'events', 'livedExperiences', 'researchOutputs', 'agendas');
  CREATE TYPE "public"."enum_projects_blocks_content_feed_2_filters_filters_regions" AS ENUM('ssa', 'nawa', 'csa', 'esea', 'lac', 'oce', 'enam');
  CREATE TYPE "public"."enum_projects_blocks_content_feed_2_fill" AS ENUM('automatic', 'automaticWithPicks', 'picksOnly');
  CREATE TYPE "public"."enum_projects_blocks_content_feed_2_sort" AS ENUM('newest', 'featuredFirst', 'upcomingSoonest', 'myOrder');
  CREATE TYPE "public"."enum_projects_blocks_content_feed_2_layout" AS ENUM('spotlight', 'grid', 'carousel', 'list');
  CREATE TYPE "public"."enum_projects_blocks_chart_2_chart_type" AS ENUM('bar', 'groupedBar', 'stackedBar', 'line', 'area', 'pie', 'donut');
  CREATE TYPE "public"."enum_projects_blocks_people_widget_2_region" AS ENUM('ssa', 'nawa', 'csa', 'esea', 'lac', 'oce', 'enam');
  CREATE TYPE "public"."enum_projects_blocks_grid_row_2_mode" AS ENUM('manual', 'dynamic-recent', 'dynamic-featured');
  CREATE TYPE "public"."enum_projects_blocks_grid_row_2_grid_columns" AS ENUM('grid-cols-2', 'grid-cols-3', 'grid-cols-4', 'grid-cols-5');
  CREATE TYPE "public"."enum_projects_blocks_grid_row_2_card_variant" AS ENUM('classic', 'wide');
  CREATE TYPE "public"."enum_projects_blocks_community_carousel_2_speed" AS ENUM('calm', 'normal');
  CREATE TYPE "public"."enum_projects_blocks_atlas_embed_2_region" AS ENUM('ssa', 'nawa', 'csa', 'esea', 'lac', 'oce', 'enam');
  CREATE TYPE "public"."enum_projects_blocks_cta1_2_section_width" AS ENUM('default', 'narrow');
  CREATE TYPE "public"."enum_projects_blocks_cta1_2_stack_align" AS ENUM('left', 'center');
  CREATE TYPE "public"."enum_projects_blocks_logo_cloud1_2_images_org_type" AS ENUM('ngo', 'research', 'university', 'government', 'international', 'company', 'community', 'foundation', 'other');
  CREATE TYPE "public"."enum_projects_blocks_logo_cloud1_2_layout" AS ENUM('grid', 'carousel', 'marquee');
  CREATE TYPE "public"."enum_projects_blocks_logo_cloud1_2_motion_speed" AS ENUM('default', 'slow');
  CREATE TYPE "public"."enum_projects_regions" AS ENUM('ssa', 'nawa', 'csa', 'esea', 'lac', 'oce', 'enam');
  CREATE TYPE "public"."enum_projects_stage" AS ENUM('planning', 'active', 'completed', 'on-hold', 'cancelled');
  CREATE TYPE "public"."enum__projects_v_blocks_hero1_image_position" AS ENUM('right', 'left');
  CREATE TYPE "public"."enum__projects_v_blocks_section_header_section_width" AS ENUM('default', 'narrow');
  CREATE TYPE "public"."enum__projects_v_blocks_section_header_stack_align" AS ENUM('left', 'center');
  CREATE TYPE "public"."enum__projects_v_blocks_text_section_width" AS ENUM('reading', 'wide');
  CREATE TYPE "public"."enum__projects_v_blocks_pictures_layout" AS ENUM('grid', 'feature', 'pair', 'full');
  CREATE TYPE "public"."enum__projects_v_blocks_carousel1_size" AS ENUM('one', 'two', 'three');
  CREATE TYPE "public"."enum__projects_v_blocks_carousel1_indicators" AS ENUM('none', 'dots', 'count');
  CREATE TYPE "public"."enum__projects_v_blocks_content_feed_kinds" AS ENUM('caseStudies', 'newsPosts', 'events', 'livedExperiences', 'researchOutputs', 'agendas');
  CREATE TYPE "public"."enum__projects_v_blocks_content_feed_filters_filters_regions" AS ENUM('ssa', 'nawa', 'csa', 'esea', 'lac', 'oce', 'enam');
  CREATE TYPE "public"."enum__projects_v_blocks_content_feed_fill" AS ENUM('automatic', 'automaticWithPicks', 'picksOnly');
  CREATE TYPE "public"."enum__projects_v_blocks_content_feed_sort" AS ENUM('newest', 'featuredFirst', 'upcomingSoonest', 'myOrder');
  CREATE TYPE "public"."enum__projects_v_blocks_content_feed_layout" AS ENUM('spotlight', 'grid', 'carousel', 'list');
  CREATE TYPE "public"."enum__projects_v_blocks_chart_chart_type" AS ENUM('bar', 'groupedBar', 'stackedBar', 'line', 'area', 'pie', 'donut');
  CREATE TYPE "public"."enum__projects_v_blocks_people_widget_region" AS ENUM('ssa', 'nawa', 'csa', 'esea', 'lac', 'oce', 'enam');
  CREATE TYPE "public"."enum__projects_v_blocks_grid_row_mode" AS ENUM('manual', 'dynamic-recent', 'dynamic-featured');
  CREATE TYPE "public"."enum__projects_v_blocks_grid_row_grid_columns" AS ENUM('grid-cols-2', 'grid-cols-3', 'grid-cols-4', 'grid-cols-5');
  CREATE TYPE "public"."enum__projects_v_blocks_grid_row_card_variant" AS ENUM('classic', 'wide');
  CREATE TYPE "public"."enum__projects_v_blocks_community_carousel_speed" AS ENUM('calm', 'normal');
  CREATE TYPE "public"."enum__projects_v_blocks_atlas_embed_region" AS ENUM('ssa', 'nawa', 'csa', 'esea', 'lac', 'oce', 'enam');
  CREATE TYPE "public"."enum__projects_v_blocks_cta1_section_width" AS ENUM('default', 'narrow');
  CREATE TYPE "public"."enum__projects_v_blocks_cta1_stack_align" AS ENUM('left', 'center');
  CREATE TYPE "public"."enum__projects_v_blocks_logo_cloud1_images_org_type" AS ENUM('ngo', 'research', 'university', 'government', 'international', 'company', 'community', 'foundation', 'other');
  CREATE TYPE "public"."enum__projects_v_blocks_logo_cloud1_layout" AS ENUM('grid', 'carousel', 'marquee');
  CREATE TYPE "public"."enum__projects_v_blocks_logo_cloud1_motion_speed" AS ENUM('default', 'slow');
  CREATE TYPE "public"."enum__projects_v_blocks_hero1_2_image_position" AS ENUM('right', 'left');
  CREATE TYPE "public"."enum__projects_v_blocks_section_header_2_section_width" AS ENUM('default', 'narrow');
  CREATE TYPE "public"."enum__projects_v_blocks_section_header_2_stack_align" AS ENUM('left', 'center');
  CREATE TYPE "public"."enum__projects_v_blocks_text_section_2_width" AS ENUM('reading', 'wide');
  CREATE TYPE "public"."enum__projects_v_blocks_pictures_2_layout" AS ENUM('grid', 'feature', 'pair', 'full');
  CREATE TYPE "public"."enum__projects_v_blocks_carousel1_2_size" AS ENUM('one', 'two', 'three');
  CREATE TYPE "public"."enum__projects_v_blocks_carousel1_2_indicators" AS ENUM('none', 'dots', 'count');
  CREATE TYPE "public"."enum__projects_v_blocks_content_feed_2_kinds" AS ENUM('caseStudies', 'newsPosts', 'events', 'livedExperiences', 'researchOutputs', 'agendas');
  CREATE TYPE "public"."enum__projects_v_blocks_content_feed_2_filters_filters_regions" AS ENUM('ssa', 'nawa', 'csa', 'esea', 'lac', 'oce', 'enam');
  CREATE TYPE "public"."enum__projects_v_blocks_content_feed_2_fill" AS ENUM('automatic', 'automaticWithPicks', 'picksOnly');
  CREATE TYPE "public"."enum__projects_v_blocks_content_feed_2_sort" AS ENUM('newest', 'featuredFirst', 'upcomingSoonest', 'myOrder');
  CREATE TYPE "public"."enum__projects_v_blocks_content_feed_2_layout" AS ENUM('spotlight', 'grid', 'carousel', 'list');
  CREATE TYPE "public"."enum__projects_v_blocks_chart_2_chart_type" AS ENUM('bar', 'groupedBar', 'stackedBar', 'line', 'area', 'pie', 'donut');
  CREATE TYPE "public"."enum__projects_v_blocks_people_widget_2_region" AS ENUM('ssa', 'nawa', 'csa', 'esea', 'lac', 'oce', 'enam');
  CREATE TYPE "public"."enum__projects_v_blocks_grid_row_2_mode" AS ENUM('manual', 'dynamic-recent', 'dynamic-featured');
  CREATE TYPE "public"."enum__projects_v_blocks_grid_row_2_grid_columns" AS ENUM('grid-cols-2', 'grid-cols-3', 'grid-cols-4', 'grid-cols-5');
  CREATE TYPE "public"."enum__projects_v_blocks_grid_row_2_card_variant" AS ENUM('classic', 'wide');
  CREATE TYPE "public"."enum__projects_v_blocks_community_carousel_2_speed" AS ENUM('calm', 'normal');
  CREATE TYPE "public"."enum__projects_v_blocks_atlas_embed_2_region" AS ENUM('ssa', 'nawa', 'csa', 'esea', 'lac', 'oce', 'enam');
  CREATE TYPE "public"."enum__projects_v_blocks_cta1_2_section_width" AS ENUM('default', 'narrow');
  CREATE TYPE "public"."enum__projects_v_blocks_cta1_2_stack_align" AS ENUM('left', 'center');
  CREATE TYPE "public"."enum__projects_v_blocks_logo_cloud1_2_images_org_type" AS ENUM('ngo', 'research', 'university', 'government', 'international', 'company', 'community', 'foundation', 'other');
  CREATE TYPE "public"."enum__projects_v_blocks_logo_cloud1_2_layout" AS ENUM('grid', 'carousel', 'marquee');
  CREATE TYPE "public"."enum__projects_v_blocks_logo_cloud1_2_motion_speed" AS ENUM('default', 'slow');
  CREATE TYPE "public"."enum__projects_v_version_regions" AS ENUM('ssa', 'nawa', 'csa', 'esea', 'lac', 'oce', 'enam');
  CREATE TYPE "public"."enum__projects_v_version_type" AS ENUM('research', 'implementation', 'pilot', 'community', 'policy', 'technology', 'other');
  CREATE TYPE "public"."enum__projects_v_version_stage" AS ENUM('planning', 'active', 'completed', 'on-hold', 'cancelled');
  CREATE TYPE "public"."enum__projects_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__projects_v_published_locale" AS ENUM('en', 'es', 'fr', 'ar');
  CREATE TYPE "public"."enum_project_pages_blocks_hero1_image_position" AS ENUM('right', 'left');
  CREATE TYPE "public"."enum_project_pages_blocks_section_header_section_width" AS ENUM('default', 'narrow');
  CREATE TYPE "public"."enum_project_pages_blocks_section_header_stack_align" AS ENUM('left', 'center');
  CREATE TYPE "public"."enum_project_pages_blocks_text_section_width" AS ENUM('reading', 'wide');
  CREATE TYPE "public"."enum_project_pages_blocks_pictures_layout" AS ENUM('grid', 'feature', 'pair', 'full');
  CREATE TYPE "public"."enum_project_pages_blocks_carousel1_size" AS ENUM('one', 'two', 'three');
  CREATE TYPE "public"."enum_project_pages_blocks_carousel1_indicators" AS ENUM('none', 'dots', 'count');
  CREATE TYPE "public"."enum_project_pages_blocks_content_feed_kinds" AS ENUM('caseStudies', 'newsPosts', 'events', 'livedExperiences', 'researchOutputs', 'agendas');
  CREATE TYPE "public"."enum_project_pages_blocks_content_feed_filters_filters_regions" AS ENUM('ssa', 'nawa', 'csa', 'esea', 'lac', 'oce', 'enam');
  CREATE TYPE "public"."enum_project_pages_blocks_content_feed_fill" AS ENUM('automatic', 'automaticWithPicks', 'picksOnly');
  CREATE TYPE "public"."enum_project_pages_blocks_content_feed_sort" AS ENUM('newest', 'featuredFirst', 'upcomingSoonest', 'myOrder');
  CREATE TYPE "public"."enum_project_pages_blocks_content_feed_layout" AS ENUM('spotlight', 'grid', 'carousel', 'list');
  CREATE TYPE "public"."enum_project_pages_blocks_chart_chart_type" AS ENUM('bar', 'groupedBar', 'stackedBar', 'line', 'area', 'pie', 'donut');
  CREATE TYPE "public"."enum_project_pages_blocks_people_widget_region" AS ENUM('ssa', 'nawa', 'csa', 'esea', 'lac', 'oce', 'enam');
  CREATE TYPE "public"."enum_project_pages_blocks_grid_row_mode" AS ENUM('manual', 'dynamic-recent', 'dynamic-featured');
  CREATE TYPE "public"."enum_project_pages_blocks_grid_row_grid_columns" AS ENUM('grid-cols-2', 'grid-cols-3', 'grid-cols-4', 'grid-cols-5');
  CREATE TYPE "public"."enum_project_pages_blocks_grid_row_card_variant" AS ENUM('classic', 'wide');
  CREATE TYPE "public"."enum_project_pages_blocks_community_carousel_speed" AS ENUM('calm', 'normal');
  CREATE TYPE "public"."enum_project_pages_blocks_atlas_embed_region" AS ENUM('ssa', 'nawa', 'csa', 'esea', 'lac', 'oce', 'enam');
  CREATE TYPE "public"."enum_project_pages_blocks_cta1_section_width" AS ENUM('default', 'narrow');
  CREATE TYPE "public"."enum_project_pages_blocks_cta1_stack_align" AS ENUM('left', 'center');
  CREATE TYPE "public"."enum_project_pages_blocks_logo_cloud1_images_org_type" AS ENUM('ngo', 'research', 'university', 'government', 'international', 'company', 'community', 'foundation', 'other');
  CREATE TYPE "public"."enum_project_pages_blocks_logo_cloud1_layout" AS ENUM('grid', 'carousel', 'marquee');
  CREATE TYPE "public"."enum_project_pages_blocks_logo_cloud1_motion_speed" AS ENUM('default', 'slow');
  CREATE TYPE "public"."enum_project_pages_blocks_hero1_2_image_position" AS ENUM('right', 'left');
  CREATE TYPE "public"."enum_project_pages_blocks_section_header_2_section_width" AS ENUM('default', 'narrow');
  CREATE TYPE "public"."enum_project_pages_blocks_section_header_2_stack_align" AS ENUM('left', 'center');
  CREATE TYPE "public"."enum_project_pages_blocks_text_section_2_width" AS ENUM('reading', 'wide');
  CREATE TYPE "public"."enum_project_pages_blocks_pictures_2_layout" AS ENUM('grid', 'feature', 'pair', 'full');
  CREATE TYPE "public"."enum_project_pages_blocks_carousel1_2_size" AS ENUM('one', 'two', 'three');
  CREATE TYPE "public"."enum_project_pages_blocks_carousel1_2_indicators" AS ENUM('none', 'dots', 'count');
  CREATE TYPE "public"."enum_project_pages_blocks_content_feed_2_kinds" AS ENUM('caseStudies', 'newsPosts', 'events', 'livedExperiences', 'researchOutputs', 'agendas');
  CREATE TYPE "public"."enum_project_pages_blocks_content_feed_2_filters_f_kyys80" AS ENUM('ssa', 'nawa', 'csa', 'esea', 'lac', 'oce', 'enam');
  CREATE TYPE "public"."enum_project_pages_blocks_content_feed_2_fill" AS ENUM('automatic', 'automaticWithPicks', 'picksOnly');
  CREATE TYPE "public"."enum_project_pages_blocks_content_feed_2_sort" AS ENUM('newest', 'featuredFirst', 'upcomingSoonest', 'myOrder');
  CREATE TYPE "public"."enum_project_pages_blocks_content_feed_2_layout" AS ENUM('spotlight', 'grid', 'carousel', 'list');
  CREATE TYPE "public"."enum_project_pages_blocks_chart_2_chart_type" AS ENUM('bar', 'groupedBar', 'stackedBar', 'line', 'area', 'pie', 'donut');
  CREATE TYPE "public"."enum_project_pages_blocks_people_widget_2_region" AS ENUM('ssa', 'nawa', 'csa', 'esea', 'lac', 'oce', 'enam');
  CREATE TYPE "public"."enum_project_pages_blocks_grid_row_2_mode" AS ENUM('manual', 'dynamic-recent', 'dynamic-featured');
  CREATE TYPE "public"."enum_project_pages_blocks_grid_row_2_grid_columns" AS ENUM('grid-cols-2', 'grid-cols-3', 'grid-cols-4', 'grid-cols-5');
  CREATE TYPE "public"."enum_project_pages_blocks_grid_row_2_card_variant" AS ENUM('classic', 'wide');
  CREATE TYPE "public"."enum_project_pages_blocks_community_carousel_2_speed" AS ENUM('calm', 'normal');
  CREATE TYPE "public"."enum_project_pages_blocks_atlas_embed_2_region" AS ENUM('ssa', 'nawa', 'csa', 'esea', 'lac', 'oce', 'enam');
  CREATE TYPE "public"."enum_project_pages_blocks_cta1_2_section_width" AS ENUM('default', 'narrow');
  CREATE TYPE "public"."enum_project_pages_blocks_cta1_2_stack_align" AS ENUM('left', 'center');
  CREATE TYPE "public"."enum_project_pages_blocks_logo_cloud1_2_images_org_type" AS ENUM('ngo', 'research', 'university', 'government', 'international', 'company', 'community', 'foundation', 'other');
  CREATE TYPE "public"."enum_project_pages_blocks_logo_cloud1_2_layout" AS ENUM('grid', 'carousel', 'marquee');
  CREATE TYPE "public"."enum_project_pages_blocks_logo_cloud1_2_motion_speed" AS ENUM('default', 'slow');
  CREATE TYPE "public"."enum_project_pages_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__project_pages_v_blocks_hero1_image_position" AS ENUM('right', 'left');
  CREATE TYPE "public"."enum__project_pages_v_blocks_section_header_section_width" AS ENUM('default', 'narrow');
  CREATE TYPE "public"."enum__project_pages_v_blocks_section_header_stack_align" AS ENUM('left', 'center');
  CREATE TYPE "public"."enum__project_pages_v_blocks_text_section_width" AS ENUM('reading', 'wide');
  CREATE TYPE "public"."enum__project_pages_v_blocks_pictures_layout" AS ENUM('grid', 'feature', 'pair', 'full');
  CREATE TYPE "public"."enum__project_pages_v_blocks_carousel1_size" AS ENUM('one', 'two', 'three');
  CREATE TYPE "public"."enum__project_pages_v_blocks_carousel1_indicators" AS ENUM('none', 'dots', 'count');
  CREATE TYPE "public"."enum__project_pages_v_blocks_content_feed_kinds" AS ENUM('caseStudies', 'newsPosts', 'events', 'livedExperiences', 'researchOutputs', 'agendas');
  CREATE TYPE "public"."enum__project_pages_v_blocks_content_feed_filters__8rrm6l" AS ENUM('ssa', 'nawa', 'csa', 'esea', 'lac', 'oce', 'enam');
  CREATE TYPE "public"."enum__project_pages_v_blocks_content_feed_fill" AS ENUM('automatic', 'automaticWithPicks', 'picksOnly');
  CREATE TYPE "public"."enum__project_pages_v_blocks_content_feed_sort" AS ENUM('newest', 'featuredFirst', 'upcomingSoonest', 'myOrder');
  CREATE TYPE "public"."enum__project_pages_v_blocks_content_feed_layout" AS ENUM('spotlight', 'grid', 'carousel', 'list');
  CREATE TYPE "public"."enum__project_pages_v_blocks_chart_chart_type" AS ENUM('bar', 'groupedBar', 'stackedBar', 'line', 'area', 'pie', 'donut');
  CREATE TYPE "public"."enum__project_pages_v_blocks_people_widget_region" AS ENUM('ssa', 'nawa', 'csa', 'esea', 'lac', 'oce', 'enam');
  CREATE TYPE "public"."enum__project_pages_v_blocks_grid_row_mode" AS ENUM('manual', 'dynamic-recent', 'dynamic-featured');
  CREATE TYPE "public"."enum__project_pages_v_blocks_grid_row_grid_columns" AS ENUM('grid-cols-2', 'grid-cols-3', 'grid-cols-4', 'grid-cols-5');
  CREATE TYPE "public"."enum__project_pages_v_blocks_grid_row_card_variant" AS ENUM('classic', 'wide');
  CREATE TYPE "public"."enum__project_pages_v_blocks_community_carousel_speed" AS ENUM('calm', 'normal');
  CREATE TYPE "public"."enum__project_pages_v_blocks_atlas_embed_region" AS ENUM('ssa', 'nawa', 'csa', 'esea', 'lac', 'oce', 'enam');
  CREATE TYPE "public"."enum__project_pages_v_blocks_cta1_section_width" AS ENUM('default', 'narrow');
  CREATE TYPE "public"."enum__project_pages_v_blocks_cta1_stack_align" AS ENUM('left', 'center');
  CREATE TYPE "public"."enum__project_pages_v_blocks_logo_cloud1_images_org_type" AS ENUM('ngo', 'research', 'university', 'government', 'international', 'company', 'community', 'foundation', 'other');
  CREATE TYPE "public"."enum__project_pages_v_blocks_logo_cloud1_layout" AS ENUM('grid', 'carousel', 'marquee');
  CREATE TYPE "public"."enum__project_pages_v_blocks_logo_cloud1_motion_speed" AS ENUM('default', 'slow');
  CREATE TYPE "public"."enum__project_pages_v_blocks_hero1_2_image_position" AS ENUM('right', 'left');
  CREATE TYPE "public"."enum__project_pages_v_blocks_section_header_2_section_width" AS ENUM('default', 'narrow');
  CREATE TYPE "public"."enum__project_pages_v_blocks_section_header_2_stack_align" AS ENUM('left', 'center');
  CREATE TYPE "public"."enum__project_pages_v_blocks_text_section_2_width" AS ENUM('reading', 'wide');
  CREATE TYPE "public"."enum__project_pages_v_blocks_pictures_2_layout" AS ENUM('grid', 'feature', 'pair', 'full');
  CREATE TYPE "public"."enum__project_pages_v_blocks_carousel1_2_size" AS ENUM('one', 'two', 'three');
  CREATE TYPE "public"."enum__project_pages_v_blocks_carousel1_2_indicators" AS ENUM('none', 'dots', 'count');
  CREATE TYPE "public"."enum__project_pages_v_blocks_content_feed_2_kinds" AS ENUM('caseStudies', 'newsPosts', 'events', 'livedExperiences', 'researchOutputs', 'agendas');
  CREATE TYPE "public"."enum__project_pages_v_blocks_content_feed_2_filter_1gdyoyg" AS ENUM('ssa', 'nawa', 'csa', 'esea', 'lac', 'oce', 'enam');
  CREATE TYPE "public"."enum__project_pages_v_blocks_content_feed_2_fill" AS ENUM('automatic', 'automaticWithPicks', 'picksOnly');
  CREATE TYPE "public"."enum__project_pages_v_blocks_content_feed_2_sort" AS ENUM('newest', 'featuredFirst', 'upcomingSoonest', 'myOrder');
  CREATE TYPE "public"."enum__project_pages_v_blocks_content_feed_2_layout" AS ENUM('spotlight', 'grid', 'carousel', 'list');
  CREATE TYPE "public"."enum__project_pages_v_blocks_chart_2_chart_type" AS ENUM('bar', 'groupedBar', 'stackedBar', 'line', 'area', 'pie', 'donut');
  CREATE TYPE "public"."enum__project_pages_v_blocks_people_widget_2_region" AS ENUM('ssa', 'nawa', 'csa', 'esea', 'lac', 'oce', 'enam');
  CREATE TYPE "public"."enum__project_pages_v_blocks_grid_row_2_mode" AS ENUM('manual', 'dynamic-recent', 'dynamic-featured');
  CREATE TYPE "public"."enum__project_pages_v_blocks_grid_row_2_grid_columns" AS ENUM('grid-cols-2', 'grid-cols-3', 'grid-cols-4', 'grid-cols-5');
  CREATE TYPE "public"."enum__project_pages_v_blocks_grid_row_2_card_variant" AS ENUM('classic', 'wide');
  CREATE TYPE "public"."enum__project_pages_v_blocks_community_carousel_2_speed" AS ENUM('calm', 'normal');
  CREATE TYPE "public"."enum__project_pages_v_blocks_atlas_embed_2_region" AS ENUM('ssa', 'nawa', 'csa', 'esea', 'lac', 'oce', 'enam');
  CREATE TYPE "public"."enum__project_pages_v_blocks_cta1_2_section_width" AS ENUM('default', 'narrow');
  CREATE TYPE "public"."enum__project_pages_v_blocks_cta1_2_stack_align" AS ENUM('left', 'center');
  CREATE TYPE "public"."enum__project_pages_v_blocks_logo_cloud1_2_images_org_type" AS ENUM('ngo', 'research', 'university', 'government', 'international', 'company', 'community', 'foundation', 'other');
  CREATE TYPE "public"."enum__project_pages_v_blocks_logo_cloud1_2_layout" AS ENUM('grid', 'carousel', 'marquee');
  CREATE TYPE "public"."enum__project_pages_v_blocks_logo_cloud1_2_motion_speed" AS ENUM('default', 'slow');
  CREATE TYPE "public"."enum__project_pages_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__project_pages_v_published_locale" AS ENUM('en', 'es', 'fr', 'ar');
  CREATE TABLE "projects_blocks_hero1_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"href" varchar,
  	"target" boolean,
  	"button_variant_variant" "enum_btn_variant" DEFAULT 'default',
  	"button_variant_size" "enum_btn_size" DEFAULT 'default',
  	"button_variant_stroke" "enum_btn_stroke" DEFAULT 'none'
  );
  
  CREATE TABLE "projects_blocks_hero1_links_locales" (
  	"title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "projects_blocks_hero1" (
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
  	"image_position" "enum_projects_blocks_hero1_image_position" DEFAULT 'right',
  	"block_name" varchar
  );
  
  CREATE TABLE "projects_blocks_hero1_locales" (
  	"tag_line" varchar,
  	"title" varchar,
  	"body" jsonb,
  	"image_alt" varchar,
  	"background_image_alt" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "projects_blocks_hero2_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"href" varchar,
  	"target" boolean,
  	"button_variant_variant" "enum_btn_variant" DEFAULT 'default',
  	"button_variant_size" "enum_btn_size" DEFAULT 'default',
  	"button_variant_stroke" "enum_btn_stroke" DEFAULT 'none'
  );
  
  CREATE TABLE "projects_blocks_hero2_links_locales" (
  	"title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "projects_blocks_hero2" (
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
  	"block_name" varchar
  );
  
  CREATE TABLE "projects_blocks_hero2_locales" (
  	"tag_line" varchar,
  	"title" varchar,
  	"body" jsonb,
  	"background_image_alt" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "projects_blocks_section_header" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"section_width" "enum_projects_blocks_section_header_section_width" DEFAULT 'default',
  	"stack_align" "enum_projects_blocks_section_header_stack_align" DEFAULT 'left',
  	"block_name" varchar
  );
  
  CREATE TABLE "projects_blocks_section_header_locales" (
  	"tag_line" varchar,
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "projects_blocks_split_content" (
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
  
  CREATE TABLE "projects_blocks_split_content_locales" (
  	"tag_line" varchar,
  	"title" varchar,
  	"body" jsonb,
  	"link_title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "projects_blocks_split_image" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_asset_id" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "projects_blocks_split_image_locales" (
  	"image_alt" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "projects_blocks_split_row" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"no_gap" boolean DEFAULT false,
  	"block_name" varchar
  );
  
  CREATE TABLE "projects_blocks_text_section" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"width" "enum_projects_blocks_text_section_width" DEFAULT 'reading',
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "projects_blocks_text_section_locales" (
  	"body" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "projects_blocks_pictures_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" varchar,
  	"credit" varchar
  );
  
  CREATE TABLE "projects_blocks_pictures_items_locales" (
  	"alt" varchar,
  	"caption" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "projects_blocks_pictures" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"layout" "enum_projects_blocks_pictures_layout" DEFAULT 'grid',
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "projects_blocks_pictures_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "projects_blocks_carousel1_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"asset_id" varchar
  );
  
  CREATE TABLE "projects_blocks_carousel1_images_locales" (
  	"alt" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "projects_blocks_carousel1" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"size" "enum_projects_blocks_carousel1_size" DEFAULT 'one',
  	"indicators" "enum_projects_blocks_carousel1_indicators" DEFAULT 'dots',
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
  	"block_name" varchar
  );
  
  CREATE TABLE "projects_blocks_carousel1_locales" (
  	"title" varchar,
  	"description" varchar,
  	"background_image_alt" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "projects_blocks_timeline_row_timelines" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "projects_blocks_timeline_row_timelines_locales" (
  	"title" varchar,
  	"tag_line" varchar,
  	"body" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "projects_blocks_timeline_row" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "projects_blocks_faqs_faqs" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "projects_blocks_faqs_faqs_locales" (
  	"title" varchar,
  	"body" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "projects_blocks_faqs" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "projects_blocks_content_feed_kinds" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_projects_blocks_content_feed_kinds",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "projects_blocks_content_feed_filters_regions" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_projects_blocks_content_feed_filters_filters_regions",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "projects_blocks_content_feed" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"fill" "enum_projects_blocks_content_feed_fill" DEFAULT 'automatic',
  	"filters_featured_only" boolean,
  	"filters_upcoming_only" boolean,
  	"sort" "enum_projects_blocks_content_feed_sort" DEFAULT 'newest',
  	"count" numeric DEFAULT 6,
  	"layout" "enum_projects_blocks_content_feed_layout" DEFAULT 'grid',
  	"view_all_show" boolean DEFAULT true,
  	"view_all_href" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "projects_blocks_content_feed_locales" (
  	"heading" varchar,
  	"intro" varchar,
  	"view_all_label" varchar,
  	"empty_title" varchar,
  	"empty_text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "projects_blocks_key_figures_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "projects_blocks_key_figures_items_locales" (
  	"value" varchar,
  	"label" varchar,
  	"note" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "projects_blocks_key_figures" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "projects_blocks_key_figures_locales" (
  	"heading" varchar,
  	"source" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "projects_blocks_chart_annotations" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"at_label" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "projects_blocks_chart" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"chart_type" "enum_projects_blocks_chart_chart_type" DEFAULT 'bar',
  	"threshold_value" numeric,
  	"threshold_label" varchar,
  	"source_url" varchar,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "projects_blocks_chart_locales" (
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
  
  CREATE TABLE "projects_blocks_data_table" (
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
  
  CREATE TABLE "projects_blocks_data_table_locales" (
  	"heading" varchar,
  	"data" varchar,
  	"caption" varchar,
  	"source" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "projects_blocks_events_calendar" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"upcoming_limit" numeric DEFAULT 6,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "projects_blocks_events_calendar_locales" (
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "projects_blocks_people_widget" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"limit" numeric DEFAULT 12,
  	"region" "enum_projects_blocks_people_widget_region",
  	"block_name" varchar
  );
  
  CREATE TABLE "projects_blocks_people_widget_locales" (
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "projects_blocks_grid_card" (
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
  
  CREATE TABLE "projects_blocks_grid_card_locales" (
  	"title" varchar,
  	"excerpt" varchar,
  	"image_alt" varchar,
  	"link_title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "projects_blocks_grid_agenda" (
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
  
  CREATE TABLE "projects_blocks_grid_news" (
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
  
  CREATE TABLE "projects_blocks_grid_news_locales" (
  	"custom_excerpt" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "projects_blocks_grid_row" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"header_image_asset_id" varchar,
  	"mode" "enum_projects_blocks_grid_row_mode" DEFAULT 'manual',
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
  	"grid_columns" "enum_projects_blocks_grid_row_grid_columns" DEFAULT 'grid-cols-3',
  	"card_variant" "enum_projects_blocks_grid_row_card_variant" DEFAULT 'classic',
  	"initial_display_count" numeric,
  	"block_name" varchar
  );
  
  CREATE TABLE "projects_blocks_grid_row_locales" (
  	"title" varchar,
  	"subtitle" varchar,
  	"description" jsonb,
  	"header_image_alt" varchar,
  	"background_image_alt" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "projects_blocks_region_map" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"show_region_stories" boolean DEFAULT true,
  	"block_name" varchar
  );
  
  CREATE TABLE "projects_blocks_region_map_locales" (
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "projects_blocks_community_carousel" (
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
  	"speed" "enum_projects_blocks_community_carousel_speed" DEFAULT 'calm',
  	"block_name" varchar
  );
  
  CREATE TABLE "projects_blocks_community_carousel_locales" (
  	"heading" varchar,
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "projects_blocks_atlas_embed" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"region" "enum_projects_blocks_atlas_embed_region",
  	"show_breakdown" boolean DEFAULT true,
  	"block_name" varchar
  );
  
  CREATE TABLE "projects_blocks_cta1_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"href" varchar,
  	"target" boolean,
  	"button_variant_variant" "enum_btn_variant" DEFAULT 'default',
  	"button_variant_size" "enum_btn_size" DEFAULT 'default',
  	"button_variant_stroke" "enum_btn_stroke" DEFAULT 'none'
  );
  
  CREATE TABLE "projects_blocks_cta1_links_locales" (
  	"title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "projects_blocks_cta1" (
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
  	"section_width" "enum_projects_blocks_cta1_section_width" DEFAULT 'default',
  	"stack_align" "enum_projects_blocks_cta1_stack_align" DEFAULT 'left',
  	"block_name" varchar
  );
  
  CREATE TABLE "projects_blocks_cta1_locales" (
  	"tag_line" varchar,
  	"title" varchar,
  	"body" jsonb,
  	"background_image_alt" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "projects_blocks_submit_story_banner" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"illustration_asset_id" varchar,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "projects_blocks_submit_story_banner_locales" (
  	"title" varchar,
  	"subtitle" varchar,
  	"cta_label" varchar,
  	"illustration_alt" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "projects_blocks_form_newsletter" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "projects_blocks_form_newsletter_locales" (
  	"consent_text" varchar,
  	"button_text" varchar,
  	"success_message" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "projects_blocks_logo_cloud1_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"asset_id" varchar,
  	"org_type" "enum_projects_blocks_logo_cloud1_images_org_type"
  );
  
  CREATE TABLE "projects_blocks_logo_cloud1_images_locales" (
  	"alt" varchar,
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "projects_blocks_logo_cloud1" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"layout" "enum_projects_blocks_logo_cloud1_layout" DEFAULT 'marquee',
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"motion_speed" "enum_projects_blocks_logo_cloud1_motion_speed" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "projects_blocks_logo_cloud1_locales" (
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "projects_blocks_carousel2" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "projects_blocks_carousel2_locales" (
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "projects_blocks_hero1_2_links" (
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
  
  CREATE TABLE "projects_blocks_hero1_2" (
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
  	"image_position" "enum_projects_blocks_hero1_2_image_position" DEFAULT 'right',
  	"block_name" varchar
  );
  
  CREATE TABLE "projects_blocks_hero2_2_links" (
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
  
  CREATE TABLE "projects_blocks_hero2_2" (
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
  	"block_name" varchar
  );
  
  CREATE TABLE "projects_blocks_section_header_2" (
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
  	"section_width" "enum_projects_blocks_section_header_2_section_width" DEFAULT 'default',
  	"stack_align" "enum_projects_blocks_section_header_2_stack_align" DEFAULT 'left',
  	"block_name" varchar
  );
  
  CREATE TABLE "projects_blocks_split_content_2" (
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
  
  CREATE TABLE "projects_blocks_split_image_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_asset_id" varchar,
  	"image_alt" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "projects_blocks_split_row_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"no_gap" boolean DEFAULT false,
  	"block_name" varchar
  );
  
  CREATE TABLE "projects_blocks_text_section_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"body" jsonb,
  	"width" "enum_projects_blocks_text_section_2_width" DEFAULT 'reading',
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "projects_blocks_pictures_2_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" varchar,
  	"alt" varchar,
  	"caption" varchar,
  	"credit" varchar
  );
  
  CREATE TABLE "projects_blocks_pictures_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"layout" "enum_projects_blocks_pictures_2_layout" DEFAULT 'grid',
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "projects_blocks_carousel1_2_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"asset_id" varchar,
  	"alt" varchar
  );
  
  CREATE TABLE "projects_blocks_carousel1_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"size" "enum_projects_blocks_carousel1_2_size" DEFAULT 'one',
  	"indicators" "enum_projects_blocks_carousel1_2_indicators" DEFAULT 'dots',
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
  	"block_name" varchar
  );
  
  CREATE TABLE "projects_blocks_timeline_row_2_timelines" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"tag_line" varchar,
  	"body" jsonb
  );
  
  CREATE TABLE "projects_blocks_timeline_row_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "projects_blocks_faqs_2_faqs" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" jsonb
  );
  
  CREATE TABLE "projects_blocks_faqs_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "projects_blocks_content_feed_2_kinds" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_projects_blocks_content_feed_2_kinds",
  	"locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "projects_blocks_content_feed_2_filters_regions" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_projects_blocks_content_feed_2_filters_filters_regions",
  	"locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "projects_blocks_content_feed_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"fill" "enum_projects_blocks_content_feed_2_fill" DEFAULT 'automatic',
  	"filters_featured_only" boolean,
  	"filters_upcoming_only" boolean,
  	"sort" "enum_projects_blocks_content_feed_2_sort" DEFAULT 'newest',
  	"count" numeric DEFAULT 6,
  	"layout" "enum_projects_blocks_content_feed_2_layout" DEFAULT 'grid',
  	"view_all_show" boolean DEFAULT true,
  	"view_all_href" varchar,
  	"view_all_label" varchar,
  	"empty_title" varchar,
  	"empty_text" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "projects_blocks_key_figures_2_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"note" varchar
  );
  
  CREATE TABLE "projects_blocks_key_figures_2" (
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
  
  CREATE TABLE "projects_blocks_chart_2_annotations" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"at_label" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "projects_blocks_chart_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"chart_type" "enum_projects_blocks_chart_2_chart_type" DEFAULT 'bar',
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
  
  CREATE TABLE "projects_blocks_data_table_2" (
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
  
  CREATE TABLE "projects_blocks_events_calendar_2" (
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
  	"block_name" varchar
  );
  
  CREATE TABLE "projects_blocks_people_widget_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"limit" numeric DEFAULT 12,
  	"region" "enum_projects_blocks_people_widget_2_region",
  	"block_name" varchar
  );
  
  CREATE TABLE "projects_blocks_grid_card_2" (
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
  
  CREATE TABLE "projects_blocks_grid_agenda_2" (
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
  
  CREATE TABLE "projects_blocks_grid_news_2" (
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
  
  CREATE TABLE "projects_blocks_grid_row_2" (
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
  	"mode" "enum_projects_blocks_grid_row_2_mode" DEFAULT 'manual',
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
  	"grid_columns" "enum_projects_blocks_grid_row_2_grid_columns" DEFAULT 'grid-cols-3',
  	"card_variant" "enum_projects_blocks_grid_row_2_card_variant" DEFAULT 'classic',
  	"initial_display_count" numeric,
  	"block_name" varchar
  );
  
  CREATE TABLE "projects_blocks_region_map_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"show_region_stories" boolean DEFAULT true,
  	"block_name" varchar
  );
  
  CREATE TABLE "projects_blocks_community_carousel_2" (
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
  	"speed" "enum_projects_blocks_community_carousel_2_speed" DEFAULT 'calm',
  	"block_name" varchar
  );
  
  CREATE TABLE "projects_blocks_atlas_embed_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"region" "enum_projects_blocks_atlas_embed_2_region",
  	"show_breakdown" boolean DEFAULT true,
  	"block_name" varchar
  );
  
  CREATE TABLE "projects_blocks_cta1_2_links" (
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
  
  CREATE TABLE "projects_blocks_cta1_2" (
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
  	"section_width" "enum_projects_blocks_cta1_2_section_width" DEFAULT 'default',
  	"stack_align" "enum_projects_blocks_cta1_2_stack_align" DEFAULT 'left',
  	"block_name" varchar
  );
  
  CREATE TABLE "projects_blocks_submit_story_banner_2" (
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
  	"block_name" varchar
  );
  
  CREATE TABLE "projects_blocks_form_newsletter_2" (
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
  	"block_name" varchar
  );
  
  CREATE TABLE "projects_blocks_logo_cloud1_2_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"asset_id" varchar,
  	"alt" varchar,
  	"label" varchar,
  	"org_type" "enum_projects_blocks_logo_cloud1_2_images_org_type"
  );
  
  CREATE TABLE "projects_blocks_logo_cloud1_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"layout" "enum_projects_blocks_logo_cloud1_2_layout" DEFAULT 'marquee',
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"motion_speed" "enum_projects_blocks_logo_cloud1_2_motion_speed" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "projects_blocks_carousel2_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "projects_regions" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_projects_regions",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_projects_v_blocks_hero1_links" (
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
  
  CREATE TABLE "_projects_v_blocks_hero1_links_locales" (
  	"title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_projects_v_blocks_hero1" (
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
  	"image_position" "enum__projects_v_blocks_hero1_image_position" DEFAULT 'right',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_hero1_locales" (
  	"tag_line" varchar,
  	"title" varchar,
  	"body" jsonb,
  	"image_alt" varchar,
  	"background_image_alt" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_projects_v_blocks_hero2_links" (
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
  
  CREATE TABLE "_projects_v_blocks_hero2_links_locales" (
  	"title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_projects_v_blocks_hero2" (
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
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_hero2_locales" (
  	"tag_line" varchar,
  	"title" varchar,
  	"body" jsonb,
  	"background_image_alt" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_projects_v_blocks_section_header" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"section_width" "enum__projects_v_blocks_section_header_section_width" DEFAULT 'default',
  	"stack_align" "enum__projects_v_blocks_section_header_stack_align" DEFAULT 'left',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_section_header_locales" (
  	"tag_line" varchar,
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_projects_v_blocks_split_content" (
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
  
  CREATE TABLE "_projects_v_blocks_split_content_locales" (
  	"tag_line" varchar,
  	"title" varchar,
  	"body" jsonb,
  	"link_title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_projects_v_blocks_split_image" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_asset_id" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_split_image_locales" (
  	"image_alt" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_projects_v_blocks_split_row" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"no_gap" boolean DEFAULT false,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_text_section" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"width" "enum__projects_v_blocks_text_section_width" DEFAULT 'reading',
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_text_section_locales" (
  	"body" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_projects_v_blocks_pictures_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" varchar,
  	"credit" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_pictures_items_locales" (
  	"alt" varchar,
  	"caption" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_projects_v_blocks_pictures" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"layout" "enum__projects_v_blocks_pictures_layout" DEFAULT 'grid',
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_pictures_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_projects_v_blocks_carousel1_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"asset_id" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_carousel1_images_locales" (
  	"alt" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_projects_v_blocks_carousel1" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"size" "enum__projects_v_blocks_carousel1_size" DEFAULT 'one',
  	"indicators" "enum__projects_v_blocks_carousel1_indicators" DEFAULT 'dots',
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
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_carousel1_locales" (
  	"title" varchar,
  	"description" varchar,
  	"background_image_alt" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_projects_v_blocks_timeline_row_timelines" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_timeline_row_timelines_locales" (
  	"title" varchar,
  	"tag_line" varchar,
  	"body" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_projects_v_blocks_timeline_row" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_faqs_faqs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_faqs_faqs_locales" (
  	"title" varchar,
  	"body" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_projects_v_blocks_faqs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_content_feed_kinds" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__projects_v_blocks_content_feed_kinds",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_projects_v_blocks_content_feed_filters_regions" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__projects_v_blocks_content_feed_filters_filters_regions",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_projects_v_blocks_content_feed" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"fill" "enum__projects_v_blocks_content_feed_fill" DEFAULT 'automatic',
  	"filters_featured_only" boolean,
  	"filters_upcoming_only" boolean,
  	"sort" "enum__projects_v_blocks_content_feed_sort" DEFAULT 'newest',
  	"count" numeric DEFAULT 6,
  	"layout" "enum__projects_v_blocks_content_feed_layout" DEFAULT 'grid',
  	"view_all_show" boolean DEFAULT true,
  	"view_all_href" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_content_feed_locales" (
  	"heading" varchar,
  	"intro" varchar,
  	"view_all_label" varchar,
  	"empty_title" varchar,
  	"empty_text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_projects_v_blocks_key_figures_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_key_figures_items_locales" (
  	"value" varchar,
  	"label" varchar,
  	"note" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_projects_v_blocks_key_figures" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_key_figures_locales" (
  	"heading" varchar,
  	"source" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_projects_v_blocks_chart_annotations" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"at_label" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_chart" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"chart_type" "enum__projects_v_blocks_chart_chart_type" DEFAULT 'bar',
  	"threshold_value" numeric,
  	"threshold_label" varchar,
  	"source_url" varchar,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_chart_locales" (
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
  
  CREATE TABLE "_projects_v_blocks_data_table" (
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
  
  CREATE TABLE "_projects_v_blocks_data_table_locales" (
  	"heading" varchar,
  	"data" varchar,
  	"caption" varchar,
  	"source" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_projects_v_blocks_events_calendar" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"upcoming_limit" numeric DEFAULT 6,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_events_calendar_locales" (
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_projects_v_blocks_people_widget" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"limit" numeric DEFAULT 12,
  	"region" "enum__projects_v_blocks_people_widget_region",
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_people_widget_locales" (
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_projects_v_blocks_grid_card" (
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
  
  CREATE TABLE "_projects_v_blocks_grid_card_locales" (
  	"title" varchar,
  	"excerpt" varchar,
  	"image_alt" varchar,
  	"link_title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_projects_v_blocks_grid_agenda" (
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
  
  CREATE TABLE "_projects_v_blocks_grid_news" (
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
  
  CREATE TABLE "_projects_v_blocks_grid_news_locales" (
  	"custom_excerpt" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_projects_v_blocks_grid_row" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"header_image_asset_id" varchar,
  	"mode" "enum__projects_v_blocks_grid_row_mode" DEFAULT 'manual',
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
  	"grid_columns" "enum__projects_v_blocks_grid_row_grid_columns" DEFAULT 'grid-cols-3',
  	"card_variant" "enum__projects_v_blocks_grid_row_card_variant" DEFAULT 'classic',
  	"initial_display_count" numeric,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_grid_row_locales" (
  	"title" varchar,
  	"subtitle" varchar,
  	"description" jsonb,
  	"header_image_alt" varchar,
  	"background_image_alt" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_projects_v_blocks_region_map" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"show_region_stories" boolean DEFAULT true,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_region_map_locales" (
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_projects_v_blocks_community_carousel" (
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
  	"speed" "enum__projects_v_blocks_community_carousel_speed" DEFAULT 'calm',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_community_carousel_locales" (
  	"heading" varchar,
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_projects_v_blocks_atlas_embed" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"region" "enum__projects_v_blocks_atlas_embed_region",
  	"show_breakdown" boolean DEFAULT true,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_cta1_links" (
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
  
  CREATE TABLE "_projects_v_blocks_cta1_links_locales" (
  	"title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_projects_v_blocks_cta1" (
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
  	"section_width" "enum__projects_v_blocks_cta1_section_width" DEFAULT 'default',
  	"stack_align" "enum__projects_v_blocks_cta1_stack_align" DEFAULT 'left',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_cta1_locales" (
  	"tag_line" varchar,
  	"title" varchar,
  	"body" jsonb,
  	"background_image_alt" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_projects_v_blocks_submit_story_banner" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"illustration_asset_id" varchar,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_submit_story_banner_locales" (
  	"title" varchar,
  	"subtitle" varchar,
  	"cta_label" varchar,
  	"illustration_alt" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_projects_v_blocks_form_newsletter" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_form_newsletter_locales" (
  	"consent_text" varchar,
  	"button_text" varchar,
  	"success_message" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_projects_v_blocks_logo_cloud1_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"asset_id" varchar,
  	"org_type" "enum__projects_v_blocks_logo_cloud1_images_org_type",
  	"_uuid" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_logo_cloud1_images_locales" (
  	"alt" varchar,
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_projects_v_blocks_logo_cloud1" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"layout" "enum__projects_v_blocks_logo_cloud1_layout" DEFAULT 'marquee',
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"motion_speed" "enum__projects_v_blocks_logo_cloud1_motion_speed" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_logo_cloud1_locales" (
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_projects_v_blocks_carousel2" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_carousel2_locales" (
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_projects_v_blocks_hero1_2_links" (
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
  
  CREATE TABLE "_projects_v_blocks_hero1_2" (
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
  	"image_position" "enum__projects_v_blocks_hero1_2_image_position" DEFAULT 'right',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_hero2_2_links" (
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
  
  CREATE TABLE "_projects_v_blocks_hero2_2" (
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
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_section_header_2" (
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
  	"section_width" "enum__projects_v_blocks_section_header_2_section_width" DEFAULT 'default',
  	"stack_align" "enum__projects_v_blocks_section_header_2_stack_align" DEFAULT 'left',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_split_content_2" (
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
  
  CREATE TABLE "_projects_v_blocks_split_image_2" (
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
  
  CREATE TABLE "_projects_v_blocks_split_row_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"no_gap" boolean DEFAULT false,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_text_section_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"body" jsonb,
  	"width" "enum__projects_v_blocks_text_section_2_width" DEFAULT 'reading',
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_pictures_2_items" (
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
  
  CREATE TABLE "_projects_v_blocks_pictures_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"layout" "enum__projects_v_blocks_pictures_2_layout" DEFAULT 'grid',
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_carousel1_2_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"asset_id" varchar,
  	"alt" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_carousel1_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"size" "enum__projects_v_blocks_carousel1_2_size" DEFAULT 'one',
  	"indicators" "enum__projects_v_blocks_carousel1_2_indicators" DEFAULT 'dots',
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
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_timeline_row_2_timelines" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"tag_line" varchar,
  	"body" jsonb,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_timeline_row_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_faqs_2_faqs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" jsonb,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_faqs_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_content_feed_2_kinds" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__projects_v_blocks_content_feed_2_kinds",
  	"locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_projects_v_blocks_content_feed_2_filters_regions" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__projects_v_blocks_content_feed_2_filters_filters_regions",
  	"locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_projects_v_blocks_content_feed_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"fill" "enum__projects_v_blocks_content_feed_2_fill" DEFAULT 'automatic',
  	"filters_featured_only" boolean,
  	"filters_upcoming_only" boolean,
  	"sort" "enum__projects_v_blocks_content_feed_2_sort" DEFAULT 'newest',
  	"count" numeric DEFAULT 6,
  	"layout" "enum__projects_v_blocks_content_feed_2_layout" DEFAULT 'grid',
  	"view_all_show" boolean DEFAULT true,
  	"view_all_href" varchar,
  	"view_all_label" varchar,
  	"empty_title" varchar,
  	"empty_text" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_key_figures_2_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"note" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_key_figures_2" (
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
  
  CREATE TABLE "_projects_v_blocks_chart_2_annotations" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"at_label" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_chart_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"chart_type" "enum__projects_v_blocks_chart_2_chart_type" DEFAULT 'bar',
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
  
  CREATE TABLE "_projects_v_blocks_data_table_2" (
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
  
  CREATE TABLE "_projects_v_blocks_events_calendar_2" (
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
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_people_widget_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"limit" numeric DEFAULT 12,
  	"region" "enum__projects_v_blocks_people_widget_2_region",
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_grid_card_2" (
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
  
  CREATE TABLE "_projects_v_blocks_grid_agenda_2" (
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
  
  CREATE TABLE "_projects_v_blocks_grid_news_2" (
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
  
  CREATE TABLE "_projects_v_blocks_grid_row_2" (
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
  	"mode" "enum__projects_v_blocks_grid_row_2_mode" DEFAULT 'manual',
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
  	"grid_columns" "enum__projects_v_blocks_grid_row_2_grid_columns" DEFAULT 'grid-cols-3',
  	"card_variant" "enum__projects_v_blocks_grid_row_2_card_variant" DEFAULT 'classic',
  	"initial_display_count" numeric,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_region_map_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"show_region_stories" boolean DEFAULT true,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_community_carousel_2" (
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
  	"speed" "enum__projects_v_blocks_community_carousel_2_speed" DEFAULT 'calm',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_atlas_embed_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"region" "enum__projects_v_blocks_atlas_embed_2_region",
  	"show_breakdown" boolean DEFAULT true,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_cta1_2_links" (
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
  
  CREATE TABLE "_projects_v_blocks_cta1_2" (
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
  	"section_width" "enum__projects_v_blocks_cta1_2_section_width" DEFAULT 'default',
  	"stack_align" "enum__projects_v_blocks_cta1_2_stack_align" DEFAULT 'left',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_submit_story_banner_2" (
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
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_form_newsletter_2" (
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
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_logo_cloud1_2_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"asset_id" varchar,
  	"alt" varchar,
  	"label" varchar,
  	"org_type" "enum__projects_v_blocks_logo_cloud1_2_images_org_type",
  	"_uuid" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_logo_cloud1_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"layout" "enum__projects_v_blocks_logo_cloud1_2_layout" DEFAULT 'marquee',
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"motion_speed" "enum__projects_v_blocks_logo_cloud1_2_motion_speed" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_projects_v_blocks_carousel2_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_projects_v_version_regions" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__projects_v_version_regions",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_projects_v_version_coverage_area" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"location" geometry(Point),
  	"name" varchar,
  	"description" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_projects_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" varchar,
  	"version_slug" varchar,
  	"version_layout_per_language" boolean DEFAULT false,
  	"version_acronym" varchar,
  	"version_type" "enum__projects_v_version_type" DEFAULT 'research',
  	"version_stage" "enum__projects_v_version_stage" DEFAULT 'active',
  	"version_cover_image_asset_id" varchar,
  	"version_lead_organization_id" varchar,
  	"version_start_date" timestamp(3) with time zone,
  	"version_end_date" timestamp(3) with time zone,
  	"version_website" varchar,
  	"version_logo_asset_id" varchar,
  	"version_location" geometry(Point),
  	"version_og_image_asset_id" varchar,
  	"version_noindex" boolean DEFAULT false,
  	"version_order_rank" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__projects_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__projects_v_published_locale",
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "_projects_v_locales" (
  	"version_name" varchar,
  	"version_description" varchar,
  	"version_cover_image_alt" varchar,
  	"version_logo_alt" varchar,
  	"version_meta_title" varchar,
  	"version_meta_description" varchar,
  	"version_og_image_alt" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_projects_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"locale" "_locales",
  	"case_studies_id" varchar,
  	"news_posts_id" varchar,
  	"events_id" varchar,
  	"lived_experiences_id" varchar,
  	"research_outputs_id" varchar,
  	"agendas_id" varchar,
  	"regional_communities_id" varchar,
  	"tags_id" varchar,
  	"organizations_id" varchar,
  	"testimonials_id" varchar
  );
  
  CREATE TABLE "project_pages_blocks_hero1_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"href" varchar,
  	"target" boolean,
  	"button_variant_variant" "enum_btn_variant" DEFAULT 'default',
  	"button_variant_size" "enum_btn_size" DEFAULT 'default',
  	"button_variant_stroke" "enum_btn_stroke" DEFAULT 'none'
  );
  
  CREATE TABLE "project_pages_blocks_hero1_links_locales" (
  	"title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "project_pages_blocks_hero1" (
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
  	"image_position" "enum_project_pages_blocks_hero1_image_position" DEFAULT 'right',
  	"block_name" varchar
  );
  
  CREATE TABLE "project_pages_blocks_hero1_locales" (
  	"tag_line" varchar,
  	"title" varchar,
  	"body" jsonb,
  	"image_alt" varchar,
  	"background_image_alt" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "project_pages_blocks_hero2_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"href" varchar,
  	"target" boolean,
  	"button_variant_variant" "enum_btn_variant" DEFAULT 'default',
  	"button_variant_size" "enum_btn_size" DEFAULT 'default',
  	"button_variant_stroke" "enum_btn_stroke" DEFAULT 'none'
  );
  
  CREATE TABLE "project_pages_blocks_hero2_links_locales" (
  	"title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "project_pages_blocks_hero2" (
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
  	"block_name" varchar
  );
  
  CREATE TABLE "project_pages_blocks_hero2_locales" (
  	"tag_line" varchar,
  	"title" varchar,
  	"body" jsonb,
  	"background_image_alt" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "project_pages_blocks_section_header" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"section_width" "enum_project_pages_blocks_section_header_section_width" DEFAULT 'default',
  	"stack_align" "enum_project_pages_blocks_section_header_stack_align" DEFAULT 'left',
  	"block_name" varchar
  );
  
  CREATE TABLE "project_pages_blocks_section_header_locales" (
  	"tag_line" varchar,
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "project_pages_blocks_split_content" (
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
  
  CREATE TABLE "project_pages_blocks_split_content_locales" (
  	"tag_line" varchar,
  	"title" varchar,
  	"body" jsonb,
  	"link_title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "project_pages_blocks_split_image" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_asset_id" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "project_pages_blocks_split_image_locales" (
  	"image_alt" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "project_pages_blocks_split_row" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"no_gap" boolean DEFAULT false,
  	"block_name" varchar
  );
  
  CREATE TABLE "project_pages_blocks_text_section" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"width" "enum_project_pages_blocks_text_section_width" DEFAULT 'reading',
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "project_pages_blocks_text_section_locales" (
  	"body" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "project_pages_blocks_pictures_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" varchar,
  	"credit" varchar
  );
  
  CREATE TABLE "project_pages_blocks_pictures_items_locales" (
  	"alt" varchar,
  	"caption" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "project_pages_blocks_pictures" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"layout" "enum_project_pages_blocks_pictures_layout" DEFAULT 'grid',
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "project_pages_blocks_pictures_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "project_pages_blocks_carousel1_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"asset_id" varchar
  );
  
  CREATE TABLE "project_pages_blocks_carousel1_images_locales" (
  	"alt" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "project_pages_blocks_carousel1" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"size" "enum_project_pages_blocks_carousel1_size" DEFAULT 'one',
  	"indicators" "enum_project_pages_blocks_carousel1_indicators" DEFAULT 'dots',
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
  	"block_name" varchar
  );
  
  CREATE TABLE "project_pages_blocks_carousel1_locales" (
  	"title" varchar,
  	"description" varchar,
  	"background_image_alt" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "project_pages_blocks_timeline_row_timelines" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "project_pages_blocks_timeline_row_timelines_locales" (
  	"title" varchar,
  	"tag_line" varchar,
  	"body" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "project_pages_blocks_timeline_row" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "project_pages_blocks_faqs_faqs" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "project_pages_blocks_faqs_faqs_locales" (
  	"title" varchar,
  	"body" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "project_pages_blocks_faqs" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "project_pages_blocks_content_feed_kinds" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_project_pages_blocks_content_feed_kinds",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "project_pages_blocks_content_feed_filters_regions" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_project_pages_blocks_content_feed_filters_filters_regions",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "project_pages_blocks_content_feed" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"fill" "enum_project_pages_blocks_content_feed_fill" DEFAULT 'automatic',
  	"filters_featured_only" boolean,
  	"filters_upcoming_only" boolean,
  	"sort" "enum_project_pages_blocks_content_feed_sort" DEFAULT 'newest',
  	"count" numeric DEFAULT 6,
  	"layout" "enum_project_pages_blocks_content_feed_layout" DEFAULT 'grid',
  	"view_all_show" boolean DEFAULT true,
  	"view_all_href" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "project_pages_blocks_content_feed_locales" (
  	"heading" varchar,
  	"intro" varchar,
  	"view_all_label" varchar,
  	"empty_title" varchar,
  	"empty_text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "project_pages_blocks_key_figures_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "project_pages_blocks_key_figures_items_locales" (
  	"value" varchar,
  	"label" varchar,
  	"note" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "project_pages_blocks_key_figures" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "project_pages_blocks_key_figures_locales" (
  	"heading" varchar,
  	"source" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "project_pages_blocks_chart_annotations" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"at_label" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "project_pages_blocks_chart" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"chart_type" "enum_project_pages_blocks_chart_chart_type" DEFAULT 'bar',
  	"threshold_value" numeric,
  	"threshold_label" varchar,
  	"source_url" varchar,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "project_pages_blocks_chart_locales" (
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
  
  CREATE TABLE "project_pages_blocks_data_table" (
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
  
  CREATE TABLE "project_pages_blocks_data_table_locales" (
  	"heading" varchar,
  	"data" varchar,
  	"caption" varchar,
  	"source" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "project_pages_blocks_events_calendar" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"upcoming_limit" numeric DEFAULT 6,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "project_pages_blocks_events_calendar_locales" (
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "project_pages_blocks_people_widget" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"limit" numeric DEFAULT 12,
  	"region" "enum_project_pages_blocks_people_widget_region",
  	"block_name" varchar
  );
  
  CREATE TABLE "project_pages_blocks_people_widget_locales" (
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "project_pages_blocks_grid_card" (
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
  
  CREATE TABLE "project_pages_blocks_grid_card_locales" (
  	"title" varchar,
  	"excerpt" varchar,
  	"image_alt" varchar,
  	"link_title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "project_pages_blocks_grid_agenda" (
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
  
  CREATE TABLE "project_pages_blocks_grid_news" (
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
  
  CREATE TABLE "project_pages_blocks_grid_news_locales" (
  	"custom_excerpt" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "project_pages_blocks_grid_row" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"header_image_asset_id" varchar,
  	"mode" "enum_project_pages_blocks_grid_row_mode" DEFAULT 'manual',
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
  	"grid_columns" "enum_project_pages_blocks_grid_row_grid_columns" DEFAULT 'grid-cols-3',
  	"card_variant" "enum_project_pages_blocks_grid_row_card_variant" DEFAULT 'classic',
  	"initial_display_count" numeric,
  	"block_name" varchar
  );
  
  CREATE TABLE "project_pages_blocks_grid_row_locales" (
  	"title" varchar,
  	"subtitle" varchar,
  	"description" jsonb,
  	"header_image_alt" varchar,
  	"background_image_alt" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "project_pages_blocks_region_map" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"show_region_stories" boolean DEFAULT true,
  	"block_name" varchar
  );
  
  CREATE TABLE "project_pages_blocks_region_map_locales" (
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "project_pages_blocks_community_carousel" (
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
  	"speed" "enum_project_pages_blocks_community_carousel_speed" DEFAULT 'calm',
  	"block_name" varchar
  );
  
  CREATE TABLE "project_pages_blocks_community_carousel_locales" (
  	"heading" varchar,
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "project_pages_blocks_atlas_embed" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"region" "enum_project_pages_blocks_atlas_embed_region",
  	"show_breakdown" boolean DEFAULT true,
  	"block_name" varchar
  );
  
  CREATE TABLE "project_pages_blocks_cta1_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"href" varchar,
  	"target" boolean,
  	"button_variant_variant" "enum_btn_variant" DEFAULT 'default',
  	"button_variant_size" "enum_btn_size" DEFAULT 'default',
  	"button_variant_stroke" "enum_btn_stroke" DEFAULT 'none'
  );
  
  CREATE TABLE "project_pages_blocks_cta1_links_locales" (
  	"title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "project_pages_blocks_cta1" (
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
  	"section_width" "enum_project_pages_blocks_cta1_section_width" DEFAULT 'default',
  	"stack_align" "enum_project_pages_blocks_cta1_stack_align" DEFAULT 'left',
  	"block_name" varchar
  );
  
  CREATE TABLE "project_pages_blocks_cta1_locales" (
  	"tag_line" varchar,
  	"title" varchar,
  	"body" jsonb,
  	"background_image_alt" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "project_pages_blocks_submit_story_banner" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"illustration_asset_id" varchar,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "project_pages_blocks_submit_story_banner_locales" (
  	"title" varchar,
  	"subtitle" varchar,
  	"cta_label" varchar,
  	"illustration_alt" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "project_pages_blocks_form_newsletter" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "project_pages_blocks_form_newsletter_locales" (
  	"consent_text" varchar,
  	"button_text" varchar,
  	"success_message" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "project_pages_blocks_logo_cloud1_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"asset_id" varchar,
  	"org_type" "enum_project_pages_blocks_logo_cloud1_images_org_type"
  );
  
  CREATE TABLE "project_pages_blocks_logo_cloud1_images_locales" (
  	"alt" varchar,
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "project_pages_blocks_logo_cloud1" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"layout" "enum_project_pages_blocks_logo_cloud1_layout" DEFAULT 'marquee',
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"motion_speed" "enum_project_pages_blocks_logo_cloud1_motion_speed" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "project_pages_blocks_logo_cloud1_locales" (
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "project_pages_blocks_carousel2" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "project_pages_blocks_carousel2_locales" (
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "project_pages_blocks_hero1_2_links" (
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
  
  CREATE TABLE "project_pages_blocks_hero1_2" (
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
  	"image_position" "enum_project_pages_blocks_hero1_2_image_position" DEFAULT 'right',
  	"block_name" varchar
  );
  
  CREATE TABLE "project_pages_blocks_hero2_2_links" (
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
  
  CREATE TABLE "project_pages_blocks_hero2_2" (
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
  	"block_name" varchar
  );
  
  CREATE TABLE "project_pages_blocks_section_header_2" (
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
  	"section_width" "enum_project_pages_blocks_section_header_2_section_width" DEFAULT 'default',
  	"stack_align" "enum_project_pages_blocks_section_header_2_stack_align" DEFAULT 'left',
  	"block_name" varchar
  );
  
  CREATE TABLE "project_pages_blocks_split_content_2" (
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
  
  CREATE TABLE "project_pages_blocks_split_image_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_asset_id" varchar,
  	"image_alt" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "project_pages_blocks_split_row_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"no_gap" boolean DEFAULT false,
  	"block_name" varchar
  );
  
  CREATE TABLE "project_pages_blocks_text_section_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"body" jsonb,
  	"width" "enum_project_pages_blocks_text_section_2_width" DEFAULT 'reading',
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "project_pages_blocks_pictures_2_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" varchar,
  	"alt" varchar,
  	"caption" varchar,
  	"credit" varchar
  );
  
  CREATE TABLE "project_pages_blocks_pictures_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"layout" "enum_project_pages_blocks_pictures_2_layout" DEFAULT 'grid',
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "project_pages_blocks_carousel1_2_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"asset_id" varchar,
  	"alt" varchar
  );
  
  CREATE TABLE "project_pages_blocks_carousel1_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"size" "enum_project_pages_blocks_carousel1_2_size" DEFAULT 'one',
  	"indicators" "enum_project_pages_blocks_carousel1_2_indicators" DEFAULT 'dots',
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
  	"block_name" varchar
  );
  
  CREATE TABLE "project_pages_blocks_timeline_row_2_timelines" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"tag_line" varchar,
  	"body" jsonb
  );
  
  CREATE TABLE "project_pages_blocks_timeline_row_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "project_pages_blocks_faqs_2_faqs" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" jsonb
  );
  
  CREATE TABLE "project_pages_blocks_faqs_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "project_pages_blocks_content_feed_2_kinds" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_project_pages_blocks_content_feed_2_kinds",
  	"locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "project_pages_blocks_content_feed_2_filters_regions" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_project_pages_blocks_content_feed_2_filters_f_kyys80",
  	"locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "project_pages_blocks_content_feed_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"fill" "enum_project_pages_blocks_content_feed_2_fill" DEFAULT 'automatic',
  	"filters_featured_only" boolean,
  	"filters_upcoming_only" boolean,
  	"sort" "enum_project_pages_blocks_content_feed_2_sort" DEFAULT 'newest',
  	"count" numeric DEFAULT 6,
  	"layout" "enum_project_pages_blocks_content_feed_2_layout" DEFAULT 'grid',
  	"view_all_show" boolean DEFAULT true,
  	"view_all_href" varchar,
  	"view_all_label" varchar,
  	"empty_title" varchar,
  	"empty_text" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "project_pages_blocks_key_figures_2_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"note" varchar
  );
  
  CREATE TABLE "project_pages_blocks_key_figures_2" (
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
  
  CREATE TABLE "project_pages_blocks_chart_2_annotations" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"at_label" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "project_pages_blocks_chart_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"chart_type" "enum_project_pages_blocks_chart_2_chart_type" DEFAULT 'bar',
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
  
  CREATE TABLE "project_pages_blocks_data_table_2" (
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
  
  CREATE TABLE "project_pages_blocks_events_calendar_2" (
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
  	"block_name" varchar
  );
  
  CREATE TABLE "project_pages_blocks_people_widget_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"limit" numeric DEFAULT 12,
  	"region" "enum_project_pages_blocks_people_widget_2_region",
  	"block_name" varchar
  );
  
  CREATE TABLE "project_pages_blocks_grid_card_2" (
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
  
  CREATE TABLE "project_pages_blocks_grid_agenda_2" (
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
  
  CREATE TABLE "project_pages_blocks_grid_news_2" (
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
  
  CREATE TABLE "project_pages_blocks_grid_row_2" (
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
  	"mode" "enum_project_pages_blocks_grid_row_2_mode" DEFAULT 'manual',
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
  	"grid_columns" "enum_project_pages_blocks_grid_row_2_grid_columns" DEFAULT 'grid-cols-3',
  	"card_variant" "enum_project_pages_blocks_grid_row_2_card_variant" DEFAULT 'classic',
  	"initial_display_count" numeric,
  	"block_name" varchar
  );
  
  CREATE TABLE "project_pages_blocks_region_map_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"show_region_stories" boolean DEFAULT true,
  	"block_name" varchar
  );
  
  CREATE TABLE "project_pages_blocks_community_carousel_2" (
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
  	"speed" "enum_project_pages_blocks_community_carousel_2_speed" DEFAULT 'calm',
  	"block_name" varchar
  );
  
  CREATE TABLE "project_pages_blocks_atlas_embed_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"region" "enum_project_pages_blocks_atlas_embed_2_region",
  	"show_breakdown" boolean DEFAULT true,
  	"block_name" varchar
  );
  
  CREATE TABLE "project_pages_blocks_cta1_2_links" (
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
  
  CREATE TABLE "project_pages_blocks_cta1_2" (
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
  	"section_width" "enum_project_pages_blocks_cta1_2_section_width" DEFAULT 'default',
  	"stack_align" "enum_project_pages_blocks_cta1_2_stack_align" DEFAULT 'left',
  	"block_name" varchar
  );
  
  CREATE TABLE "project_pages_blocks_submit_story_banner_2" (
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
  	"block_name" varchar
  );
  
  CREATE TABLE "project_pages_blocks_form_newsletter_2" (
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
  	"block_name" varchar
  );
  
  CREATE TABLE "project_pages_blocks_logo_cloud1_2_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"asset_id" varchar,
  	"alt" varchar,
  	"label" varchar,
  	"org_type" "enum_project_pages_blocks_logo_cloud1_2_images_org_type"
  );
  
  CREATE TABLE "project_pages_blocks_logo_cloud1_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"layout" "enum_project_pages_blocks_logo_cloud1_2_layout" DEFAULT 'marquee',
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"motion_speed" "enum_project_pages_blocks_logo_cloud1_2_motion_speed" DEFAULT 'default',
  	"block_name" varchar
  );
  
  CREATE TABLE "project_pages_blocks_carousel2_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "project_pages" (
  	"id" varchar PRIMARY KEY NOT NULL,
  	"_projectpages_pages_order" varchar,
  	"project_id" varchar,
  	"slug" varchar,
  	"show_in_menu" boolean DEFAULT true,
  	"layout_per_language" boolean DEFAULT false,
  	"og_image_asset_id" varchar,
  	"noindex" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_project_pages_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "project_pages_locales" (
  	"title" varchar,
  	"menu_label" varchar,
  	"meta_title" varchar,
  	"meta_description" varchar,
  	"og_image_alt" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "project_pages_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" varchar NOT NULL,
  	"path" varchar NOT NULL,
  	"locale" "_locales",
  	"case_studies_id" varchar,
  	"news_posts_id" varchar,
  	"events_id" varchar,
  	"lived_experiences_id" varchar,
  	"research_outputs_id" varchar,
  	"agendas_id" varchar,
  	"regional_communities_id" varchar,
  	"tags_id" varchar,
  	"organizations_id" varchar,
  	"testimonials_id" varchar
  );
  
  CREATE TABLE "_project_pages_v_blocks_hero1_links" (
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
  
  CREATE TABLE "_project_pages_v_blocks_hero1_links_locales" (
  	"title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_project_pages_v_blocks_hero1" (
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
  	"image_position" "enum__project_pages_v_blocks_hero1_image_position" DEFAULT 'right',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_project_pages_v_blocks_hero1_locales" (
  	"tag_line" varchar,
  	"title" varchar,
  	"body" jsonb,
  	"image_alt" varchar,
  	"background_image_alt" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_project_pages_v_blocks_hero2_links" (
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
  
  CREATE TABLE "_project_pages_v_blocks_hero2_links_locales" (
  	"title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_project_pages_v_blocks_hero2" (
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
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_project_pages_v_blocks_hero2_locales" (
  	"tag_line" varchar,
  	"title" varchar,
  	"body" jsonb,
  	"background_image_alt" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_project_pages_v_blocks_section_header" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"section_width" "enum__project_pages_v_blocks_section_header_section_width" DEFAULT 'default',
  	"stack_align" "enum__project_pages_v_blocks_section_header_stack_align" DEFAULT 'left',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_project_pages_v_blocks_section_header_locales" (
  	"tag_line" varchar,
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_project_pages_v_blocks_split_content" (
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
  
  CREATE TABLE "_project_pages_v_blocks_split_content_locales" (
  	"tag_line" varchar,
  	"title" varchar,
  	"body" jsonb,
  	"link_title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_project_pages_v_blocks_split_image" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_asset_id" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_project_pages_v_blocks_split_image_locales" (
  	"image_alt" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_project_pages_v_blocks_split_row" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"no_gap" boolean DEFAULT false,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_project_pages_v_blocks_text_section" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"width" "enum__project_pages_v_blocks_text_section_width" DEFAULT 'reading',
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_project_pages_v_blocks_text_section_locales" (
  	"body" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_project_pages_v_blocks_pictures_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" varchar,
  	"credit" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_project_pages_v_blocks_pictures_items_locales" (
  	"alt" varchar,
  	"caption" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_project_pages_v_blocks_pictures" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"layout" "enum__project_pages_v_blocks_pictures_layout" DEFAULT 'grid',
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_project_pages_v_blocks_pictures_locales" (
  	"heading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_project_pages_v_blocks_carousel1_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"asset_id" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_project_pages_v_blocks_carousel1_images_locales" (
  	"alt" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_project_pages_v_blocks_carousel1" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"size" "enum__project_pages_v_blocks_carousel1_size" DEFAULT 'one',
  	"indicators" "enum__project_pages_v_blocks_carousel1_indicators" DEFAULT 'dots',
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
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_project_pages_v_blocks_carousel1_locales" (
  	"title" varchar,
  	"description" varchar,
  	"background_image_alt" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_project_pages_v_blocks_timeline_row_timelines" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_project_pages_v_blocks_timeline_row_timelines_locales" (
  	"title" varchar,
  	"tag_line" varchar,
  	"body" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_project_pages_v_blocks_timeline_row" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_project_pages_v_blocks_faqs_faqs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_project_pages_v_blocks_faqs_faqs_locales" (
  	"title" varchar,
  	"body" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_project_pages_v_blocks_faqs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_project_pages_v_blocks_content_feed_kinds" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__project_pages_v_blocks_content_feed_kinds",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_project_pages_v_blocks_content_feed_filters_regions" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__project_pages_v_blocks_content_feed_filters__8rrm6l",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_project_pages_v_blocks_content_feed" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"fill" "enum__project_pages_v_blocks_content_feed_fill" DEFAULT 'automatic',
  	"filters_featured_only" boolean,
  	"filters_upcoming_only" boolean,
  	"sort" "enum__project_pages_v_blocks_content_feed_sort" DEFAULT 'newest',
  	"count" numeric DEFAULT 6,
  	"layout" "enum__project_pages_v_blocks_content_feed_layout" DEFAULT 'grid',
  	"view_all_show" boolean DEFAULT true,
  	"view_all_href" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_project_pages_v_blocks_content_feed_locales" (
  	"heading" varchar,
  	"intro" varchar,
  	"view_all_label" varchar,
  	"empty_title" varchar,
  	"empty_text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_project_pages_v_blocks_key_figures_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_project_pages_v_blocks_key_figures_items_locales" (
  	"value" varchar,
  	"label" varchar,
  	"note" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_project_pages_v_blocks_key_figures" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_project_pages_v_blocks_key_figures_locales" (
  	"heading" varchar,
  	"source" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_project_pages_v_blocks_chart_annotations" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"at_label" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_project_pages_v_blocks_chart" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"chart_type" "enum__project_pages_v_blocks_chart_chart_type" DEFAULT 'bar',
  	"threshold_value" numeric,
  	"threshold_label" varchar,
  	"source_url" varchar,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_project_pages_v_blocks_chart_locales" (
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
  
  CREATE TABLE "_project_pages_v_blocks_data_table" (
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
  
  CREATE TABLE "_project_pages_v_blocks_data_table_locales" (
  	"heading" varchar,
  	"data" varchar,
  	"caption" varchar,
  	"source" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_project_pages_v_blocks_events_calendar" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"upcoming_limit" numeric DEFAULT 6,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_project_pages_v_blocks_events_calendar_locales" (
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_project_pages_v_blocks_people_widget" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"limit" numeric DEFAULT 12,
  	"region" "enum__project_pages_v_blocks_people_widget_region",
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_project_pages_v_blocks_people_widget_locales" (
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_project_pages_v_blocks_grid_card" (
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
  
  CREATE TABLE "_project_pages_v_blocks_grid_card_locales" (
  	"title" varchar,
  	"excerpt" varchar,
  	"image_alt" varchar,
  	"link_title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_project_pages_v_blocks_grid_agenda" (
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
  
  CREATE TABLE "_project_pages_v_blocks_grid_news" (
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
  
  CREATE TABLE "_project_pages_v_blocks_grid_news_locales" (
  	"custom_excerpt" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_project_pages_v_blocks_grid_row" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"header_image_asset_id" varchar,
  	"mode" "enum__project_pages_v_blocks_grid_row_mode" DEFAULT 'manual',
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
  	"grid_columns" "enum__project_pages_v_blocks_grid_row_grid_columns" DEFAULT 'grid-cols-3',
  	"card_variant" "enum__project_pages_v_blocks_grid_row_card_variant" DEFAULT 'classic',
  	"initial_display_count" numeric,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_project_pages_v_blocks_grid_row_locales" (
  	"title" varchar,
  	"subtitle" varchar,
  	"description" jsonb,
  	"header_image_alt" varchar,
  	"background_image_alt" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_project_pages_v_blocks_region_map" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"show_region_stories" boolean DEFAULT true,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_project_pages_v_blocks_region_map_locales" (
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_project_pages_v_blocks_community_carousel" (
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
  	"speed" "enum__project_pages_v_blocks_community_carousel_speed" DEFAULT 'calm',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_project_pages_v_blocks_community_carousel_locales" (
  	"heading" varchar,
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_project_pages_v_blocks_atlas_embed" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"region" "enum__project_pages_v_blocks_atlas_embed_region",
  	"show_breakdown" boolean DEFAULT true,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_project_pages_v_blocks_cta1_links" (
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
  
  CREATE TABLE "_project_pages_v_blocks_cta1_links_locales" (
  	"title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_project_pages_v_blocks_cta1" (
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
  	"section_width" "enum__project_pages_v_blocks_cta1_section_width" DEFAULT 'default',
  	"stack_align" "enum__project_pages_v_blocks_cta1_stack_align" DEFAULT 'left',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_project_pages_v_blocks_cta1_locales" (
  	"tag_line" varchar,
  	"title" varchar,
  	"body" jsonb,
  	"background_image_alt" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_project_pages_v_blocks_submit_story_banner" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"illustration_asset_id" varchar,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_project_pages_v_blocks_submit_story_banner_locales" (
  	"title" varchar,
  	"subtitle" varchar,
  	"cta_label" varchar,
  	"illustration_alt" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_project_pages_v_blocks_form_newsletter" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_project_pages_v_blocks_form_newsletter_locales" (
  	"consent_text" varchar,
  	"button_text" varchar,
  	"success_message" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_project_pages_v_blocks_logo_cloud1_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"asset_id" varchar,
  	"org_type" "enum__project_pages_v_blocks_logo_cloud1_images_org_type",
  	"_uuid" varchar
  );
  
  CREATE TABLE "_project_pages_v_blocks_logo_cloud1_images_locales" (
  	"alt" varchar,
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_project_pages_v_blocks_logo_cloud1" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"layout" "enum__project_pages_v_blocks_logo_cloud1_layout" DEFAULT 'marquee',
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"motion_speed" "enum__project_pages_v_blocks_logo_cloud1_motion_speed" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_project_pages_v_blocks_logo_cloud1_locales" (
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_project_pages_v_blocks_carousel2" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_project_pages_v_blocks_carousel2_locales" (
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_project_pages_v_blocks_hero1_2_links" (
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
  
  CREATE TABLE "_project_pages_v_blocks_hero1_2" (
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
  	"image_position" "enum__project_pages_v_blocks_hero1_2_image_position" DEFAULT 'right',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_project_pages_v_blocks_hero2_2_links" (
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
  
  CREATE TABLE "_project_pages_v_blocks_hero2_2" (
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
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_project_pages_v_blocks_section_header_2" (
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
  	"section_width" "enum__project_pages_v_blocks_section_header_2_section_width" DEFAULT 'default',
  	"stack_align" "enum__project_pages_v_blocks_section_header_2_stack_align" DEFAULT 'left',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_project_pages_v_blocks_split_content_2" (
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
  
  CREATE TABLE "_project_pages_v_blocks_split_image_2" (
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
  
  CREATE TABLE "_project_pages_v_blocks_split_row_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"no_gap" boolean DEFAULT false,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_project_pages_v_blocks_text_section_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"body" jsonb,
  	"width" "enum__project_pages_v_blocks_text_section_2_width" DEFAULT 'reading',
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_project_pages_v_blocks_pictures_2_items" (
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
  
  CREATE TABLE "_project_pages_v_blocks_pictures_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"layout" "enum__project_pages_v_blocks_pictures_2_layout" DEFAULT 'grid',
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_project_pages_v_blocks_carousel1_2_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"asset_id" varchar,
  	"alt" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_project_pages_v_blocks_carousel1_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"size" "enum__project_pages_v_blocks_carousel1_2_size" DEFAULT 'one',
  	"indicators" "enum__project_pages_v_blocks_carousel1_2_indicators" DEFAULT 'dots',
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
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_project_pages_v_blocks_timeline_row_2_timelines" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"tag_line" varchar,
  	"body" jsonb,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_project_pages_v_blocks_timeline_row_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_project_pages_v_blocks_faqs_2_faqs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" jsonb,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_project_pages_v_blocks_faqs_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_project_pages_v_blocks_content_feed_2_kinds" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__project_pages_v_blocks_content_feed_2_kinds",
  	"locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_project_pages_v_blocks_content_feed_2_filters_regions" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__project_pages_v_blocks_content_feed_2_filter_1gdyoyg",
  	"locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_project_pages_v_blocks_content_feed_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"fill" "enum__project_pages_v_blocks_content_feed_2_fill" DEFAULT 'automatic',
  	"filters_featured_only" boolean,
  	"filters_upcoming_only" boolean,
  	"sort" "enum__project_pages_v_blocks_content_feed_2_sort" DEFAULT 'newest',
  	"count" numeric DEFAULT 6,
  	"layout" "enum__project_pages_v_blocks_content_feed_2_layout" DEFAULT 'grid',
  	"view_all_show" boolean DEFAULT true,
  	"view_all_href" varchar,
  	"view_all_label" varchar,
  	"empty_title" varchar,
  	"empty_text" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_project_pages_v_blocks_key_figures_2_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"note" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_project_pages_v_blocks_key_figures_2" (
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
  
  CREATE TABLE "_project_pages_v_blocks_chart_2_annotations" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"at_label" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_project_pages_v_blocks_chart_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"chart_type" "enum__project_pages_v_blocks_chart_2_chart_type" DEFAULT 'bar',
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
  
  CREATE TABLE "_project_pages_v_blocks_data_table_2" (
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
  
  CREATE TABLE "_project_pages_v_blocks_events_calendar_2" (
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
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_project_pages_v_blocks_people_widget_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"limit" numeric DEFAULT 12,
  	"region" "enum__project_pages_v_blocks_people_widget_2_region",
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_project_pages_v_blocks_grid_card_2" (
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
  
  CREATE TABLE "_project_pages_v_blocks_grid_agenda_2" (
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
  
  CREATE TABLE "_project_pages_v_blocks_grid_news_2" (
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
  
  CREATE TABLE "_project_pages_v_blocks_grid_row_2" (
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
  	"mode" "enum__project_pages_v_blocks_grid_row_2_mode" DEFAULT 'manual',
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
  	"grid_columns" "enum__project_pages_v_blocks_grid_row_2_grid_columns" DEFAULT 'grid-cols-3',
  	"card_variant" "enum__project_pages_v_blocks_grid_row_2_card_variant" DEFAULT 'classic',
  	"initial_display_count" numeric,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_project_pages_v_blocks_region_map_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"show_region_stories" boolean DEFAULT true,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_project_pages_v_blocks_community_carousel_2" (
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
  	"speed" "enum__project_pages_v_blocks_community_carousel_2_speed" DEFAULT 'calm',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_project_pages_v_blocks_atlas_embed_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"region" "enum__project_pages_v_blocks_atlas_embed_2_region",
  	"show_breakdown" boolean DEFAULT true,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_project_pages_v_blocks_cta1_2_links" (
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
  
  CREATE TABLE "_project_pages_v_blocks_cta1_2" (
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
  	"section_width" "enum__project_pages_v_blocks_cta1_2_section_width" DEFAULT 'default',
  	"stack_align" "enum__project_pages_v_blocks_cta1_2_stack_align" DEFAULT 'left',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_project_pages_v_blocks_submit_story_banner_2" (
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
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_project_pages_v_blocks_form_newsletter_2" (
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
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_project_pages_v_blocks_logo_cloud1_2_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"asset_id" varchar,
  	"alt" varchar,
  	"label" varchar,
  	"org_type" "enum__project_pages_v_blocks_logo_cloud1_2_images_org_type",
  	"_uuid" varchar
  );
  
  CREATE TABLE "_project_pages_v_blocks_logo_cloud1_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"layout" "enum__project_pages_v_blocks_logo_cloud1_2_layout" DEFAULT 'marquee',
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"motion_speed" "enum__project_pages_v_blocks_logo_cloud1_2_motion_speed" DEFAULT 'default',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_project_pages_v_blocks_carousel2_2" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"padding_top" boolean,
  	"padding_bottom" boolean,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_project_pages_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" varchar,
  	"version__projectpages_pages_order" varchar,
  	"version_project_id" varchar,
  	"version_slug" varchar,
  	"version_show_in_menu" boolean DEFAULT true,
  	"version_layout_per_language" boolean DEFAULT false,
  	"version_og_image_asset_id" varchar,
  	"version_noindex" boolean DEFAULT false,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__project_pages_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__project_pages_v_published_locale",
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "_project_pages_v_locales" (
  	"version_title" varchar,
  	"version_menu_label" varchar,
  	"version_meta_title" varchar,
  	"version_meta_description" varchar,
  	"version_og_image_alt" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_project_pages_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"locale" "_locales",
  	"case_studies_id" varchar,
  	"news_posts_id" varchar,
  	"events_id" varchar,
  	"lived_experiences_id" varchar,
  	"research_outputs_id" varchar,
  	"agendas_id" varchar,
  	"regional_communities_id" varchar,
  	"tags_id" varchar,
  	"organizations_id" varchar,
  	"testimonials_id" varchar
  );
  
  -- Hand-ordered (2026-11-20): the old lifecycle enum and Payload's draft-state enum share the
  -- name "enum_projects_status". Move the lifecycle values to "stage" and drop the old column
  -- first; only then can the type be recreated with the draft values.
  ALTER TABLE "projects" ADD COLUMN "stage" "enum_projects_stage" DEFAULT 'active';
  UPDATE "projects" SET "stage" = "status"::text::"enum_projects_stage" WHERE "status" IS NOT NULL;
  ALTER TABLE "projects" DROP COLUMN "status";
  DROP TYPE "public"."enum_projects_status";
  CREATE TYPE "public"."enum_projects_status" AS ENUM('draft', 'published');
  DROP INDEX "projects_rels_organizations_id_idx";
  DROP INDEX "projects_rels_tags_id_idx";
  ALTER TABLE "projects" ALTER COLUMN "slug" DROP NOT NULL;
  ALTER TABLE "projects_locales" ALTER COLUMN "name" DROP NOT NULL;
  ALTER TABLE "news_posts_rels" ADD COLUMN "projects_id" varchar;
  ALTER TABLE "_news_posts_v_rels" ADD COLUMN "projects_id" varchar;
  ALTER TABLE "events_rels" ADD COLUMN "projects_id" varchar;
  ALTER TABLE "case_studies_rels" ADD COLUMN "projects_id" varchar;
  ALTER TABLE "_case_studies_v_rels" ADD COLUMN "projects_id" varchar;
  ALTER TABLE "lived_experiences_rels" ADD COLUMN "projects_id" varchar;
  ALTER TABLE "_lived_experiences_v_rels" ADD COLUMN "projects_id" varchar;
  ALTER TABLE "research_outputs_rels" ADD COLUMN "projects_id" varchar;
  ALTER TABLE "agendas_rels" ADD COLUMN "projects_id" varchar;
  ALTER TABLE "projects" ADD COLUMN "layout_per_language" boolean DEFAULT false;
  ALTER TABLE "projects" ADD COLUMN "cover_image_asset_id" varchar;
  ALTER TABLE "projects" ADD COLUMN "og_image_asset_id" varchar;
  ALTER TABLE "projects" ADD COLUMN "noindex" boolean DEFAULT false;
  ALTER TABLE "projects" ADD COLUMN "_status" "enum_projects_status" DEFAULT 'draft';
  ALTER TABLE "projects_locales" ADD COLUMN "cover_image_alt" varchar;
  ALTER TABLE "projects_locales" ADD COLUMN "meta_title" varchar;
  ALTER TABLE "projects_locales" ADD COLUMN "meta_description" varchar;
  ALTER TABLE "projects_locales" ADD COLUMN "og_image_alt" varchar;
  ALTER TABLE "projects_rels" ADD COLUMN "locale" "_locales";
  ALTER TABLE "projects_rels" ADD COLUMN "case_studies_id" varchar;
  ALTER TABLE "projects_rels" ADD COLUMN "news_posts_id" varchar;
  ALTER TABLE "projects_rels" ADD COLUMN "events_id" varchar;
  ALTER TABLE "projects_rels" ADD COLUMN "lived_experiences_id" varchar;
  ALTER TABLE "projects_rels" ADD COLUMN "research_outputs_id" varchar;
  ALTER TABLE "projects_rels" ADD COLUMN "agendas_id" varchar;
  ALTER TABLE "projects_rels" ADD COLUMN "regional_communities_id" varchar;
  ALTER TABLE "projects_rels" ADD COLUMN "testimonials_id" varchar;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "project_pages_id" varchar;
  ALTER TABLE "projects_blocks_hero1_links" ADD CONSTRAINT "projects_blocks_hero1_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_hero1"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_hero1_links_locales" ADD CONSTRAINT "projects_blocks_hero1_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_hero1_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_hero1" ADD CONSTRAINT "projects_blocks_hero1_image_asset_id_media_id_fk" FOREIGN KEY ("image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects_blocks_hero1" ADD CONSTRAINT "projects_blocks_hero1_background_svg_pattern_id_media_id_fk" FOREIGN KEY ("background_svg_pattern_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects_blocks_hero1" ADD CONSTRAINT "projects_blocks_hero1_background_image_asset_id_media_id_fk" FOREIGN KEY ("background_image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects_blocks_hero1" ADD CONSTRAINT "projects_blocks_hero1_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_hero1_locales" ADD CONSTRAINT "projects_blocks_hero1_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_hero1"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_hero2_links" ADD CONSTRAINT "projects_blocks_hero2_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_hero2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_hero2_links_locales" ADD CONSTRAINT "projects_blocks_hero2_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_hero2_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_hero2" ADD CONSTRAINT "projects_blocks_hero2_background_svg_pattern_id_media_id_fk" FOREIGN KEY ("background_svg_pattern_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects_blocks_hero2" ADD CONSTRAINT "projects_blocks_hero2_background_image_asset_id_media_id_fk" FOREIGN KEY ("background_image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects_blocks_hero2" ADD CONSTRAINT "projects_blocks_hero2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_hero2_locales" ADD CONSTRAINT "projects_blocks_hero2_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_hero2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_section_header" ADD CONSTRAINT "projects_blocks_section_header_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_section_header_locales" ADD CONSTRAINT "projects_blocks_section_header_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_section_header"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_split_content" ADD CONSTRAINT "projects_blocks_split_content_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_split_content_locales" ADD CONSTRAINT "projects_blocks_split_content_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_split_content"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_split_image" ADD CONSTRAINT "projects_blocks_split_image_image_asset_id_media_id_fk" FOREIGN KEY ("image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects_blocks_split_image" ADD CONSTRAINT "projects_blocks_split_image_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_split_image_locales" ADD CONSTRAINT "projects_blocks_split_image_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_split_image"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_split_row" ADD CONSTRAINT "projects_blocks_split_row_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_text_section" ADD CONSTRAINT "projects_blocks_text_section_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_text_section_locales" ADD CONSTRAINT "projects_blocks_text_section_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_text_section"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_pictures_items" ADD CONSTRAINT "projects_blocks_pictures_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects_blocks_pictures_items" ADD CONSTRAINT "projects_blocks_pictures_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_pictures"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_pictures_items_locales" ADD CONSTRAINT "projects_blocks_pictures_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_pictures_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_pictures" ADD CONSTRAINT "projects_blocks_pictures_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_pictures_locales" ADD CONSTRAINT "projects_blocks_pictures_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_pictures"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_carousel1_images" ADD CONSTRAINT "projects_blocks_carousel1_images_asset_id_media_id_fk" FOREIGN KEY ("asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects_blocks_carousel1_images" ADD CONSTRAINT "projects_blocks_carousel1_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_carousel1"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_carousel1_images_locales" ADD CONSTRAINT "projects_blocks_carousel1_images_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_carousel1_images"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_carousel1" ADD CONSTRAINT "projects_blocks_carousel1_background_svg_pattern_id_media_id_fk" FOREIGN KEY ("background_svg_pattern_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects_blocks_carousel1" ADD CONSTRAINT "projects_blocks_carousel1_background_image_asset_id_media_id_fk" FOREIGN KEY ("background_image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects_blocks_carousel1" ADD CONSTRAINT "projects_blocks_carousel1_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_carousel1_locales" ADD CONSTRAINT "projects_blocks_carousel1_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_carousel1"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_timeline_row_timelines" ADD CONSTRAINT "projects_blocks_timeline_row_timelines_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_timeline_row"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_timeline_row_timelines_locales" ADD CONSTRAINT "projects_blocks_timeline_row_timelines_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_timeline_row_timelines"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_timeline_row" ADD CONSTRAINT "projects_blocks_timeline_row_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_faqs_faqs" ADD CONSTRAINT "projects_blocks_faqs_faqs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_faqs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_faqs_faqs_locales" ADD CONSTRAINT "projects_blocks_faqs_faqs_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_faqs_faqs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_faqs" ADD CONSTRAINT "projects_blocks_faqs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_content_feed_kinds" ADD CONSTRAINT "projects_blocks_content_feed_kinds_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."projects_blocks_content_feed"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_content_feed_filters_regions" ADD CONSTRAINT "projects_blocks_content_feed_filters_regions_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."projects_blocks_content_feed"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_content_feed" ADD CONSTRAINT "projects_blocks_content_feed_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_content_feed_locales" ADD CONSTRAINT "projects_blocks_content_feed_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_content_feed"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_key_figures_items" ADD CONSTRAINT "projects_blocks_key_figures_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_key_figures"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_key_figures_items_locales" ADD CONSTRAINT "projects_blocks_key_figures_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_key_figures_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_key_figures" ADD CONSTRAINT "projects_blocks_key_figures_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_key_figures_locales" ADD CONSTRAINT "projects_blocks_key_figures_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_key_figures"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_chart_annotations" ADD CONSTRAINT "projects_blocks_chart_annotations_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_chart"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_chart" ADD CONSTRAINT "projects_blocks_chart_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_chart_locales" ADD CONSTRAINT "projects_blocks_chart_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_chart"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_data_table" ADD CONSTRAINT "projects_blocks_data_table_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_data_table_locales" ADD CONSTRAINT "projects_blocks_data_table_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_data_table"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_events_calendar" ADD CONSTRAINT "projects_blocks_events_calendar_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_events_calendar_locales" ADD CONSTRAINT "projects_blocks_events_calendar_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_events_calendar"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_people_widget" ADD CONSTRAINT "projects_blocks_people_widget_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_people_widget_locales" ADD CONSTRAINT "projects_blocks_people_widget_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_people_widget"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_grid_card" ADD CONSTRAINT "projects_blocks_grid_card_image_asset_id_media_id_fk" FOREIGN KEY ("image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects_blocks_grid_card" ADD CONSTRAINT "projects_blocks_grid_card_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_grid_card_locales" ADD CONSTRAINT "projects_blocks_grid_card_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_grid_card"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_grid_agenda" ADD CONSTRAINT "projects_blocks_grid_agenda_agenda_id_agendas_id_fk" FOREIGN KEY ("agenda_id") REFERENCES "public"."agendas"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects_blocks_grid_agenda" ADD CONSTRAINT "projects_blocks_grid_agenda_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_grid_news" ADD CONSTRAINT "projects_blocks_grid_news_news_post_id_news_posts_id_fk" FOREIGN KEY ("news_post_id") REFERENCES "public"."news_posts"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects_blocks_grid_news" ADD CONSTRAINT "projects_blocks_grid_news_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_grid_news_locales" ADD CONSTRAINT "projects_blocks_grid_news_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_grid_news"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_grid_row" ADD CONSTRAINT "projects_blocks_grid_row_header_image_asset_id_media_id_fk" FOREIGN KEY ("header_image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects_blocks_grid_row" ADD CONSTRAINT "projects_blocks_grid_row_background_svg_pattern_id_media_id_fk" FOREIGN KEY ("background_svg_pattern_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects_blocks_grid_row" ADD CONSTRAINT "projects_blocks_grid_row_background_image_asset_id_media_id_fk" FOREIGN KEY ("background_image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects_blocks_grid_row" ADD CONSTRAINT "projects_blocks_grid_row_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_grid_row_locales" ADD CONSTRAINT "projects_blocks_grid_row_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_grid_row"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_region_map" ADD CONSTRAINT "projects_blocks_region_map_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_region_map_locales" ADD CONSTRAINT "projects_blocks_region_map_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_region_map"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_community_carousel" ADD CONSTRAINT "projects_blocks_community_carousel_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_community_carousel_locales" ADD CONSTRAINT "projects_blocks_community_carousel_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_community_carousel"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_atlas_embed" ADD CONSTRAINT "projects_blocks_atlas_embed_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_cta1_links" ADD CONSTRAINT "projects_blocks_cta1_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_cta1"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_cta1_links_locales" ADD CONSTRAINT "projects_blocks_cta1_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_cta1_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_cta1" ADD CONSTRAINT "projects_blocks_cta1_background_svg_pattern_id_media_id_fk" FOREIGN KEY ("background_svg_pattern_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects_blocks_cta1" ADD CONSTRAINT "projects_blocks_cta1_background_image_asset_id_media_id_fk" FOREIGN KEY ("background_image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects_blocks_cta1" ADD CONSTRAINT "projects_blocks_cta1_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_cta1_locales" ADD CONSTRAINT "projects_blocks_cta1_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_cta1"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_submit_story_banner" ADD CONSTRAINT "projects_blocks_submit_story_banner_illustration_asset_id_media_id_fk" FOREIGN KEY ("illustration_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects_blocks_submit_story_banner" ADD CONSTRAINT "projects_blocks_submit_story_banner_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_submit_story_banner_locales" ADD CONSTRAINT "projects_blocks_submit_story_banner_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_submit_story_banner"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_form_newsletter" ADD CONSTRAINT "projects_blocks_form_newsletter_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_form_newsletter_locales" ADD CONSTRAINT "projects_blocks_form_newsletter_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_form_newsletter"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_logo_cloud1_images" ADD CONSTRAINT "projects_blocks_logo_cloud1_images_asset_id_media_id_fk" FOREIGN KEY ("asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects_blocks_logo_cloud1_images" ADD CONSTRAINT "projects_blocks_logo_cloud1_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_logo_cloud1"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_logo_cloud1_images_locales" ADD CONSTRAINT "projects_blocks_logo_cloud1_images_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_logo_cloud1_images"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_logo_cloud1" ADD CONSTRAINT "projects_blocks_logo_cloud1_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_logo_cloud1_locales" ADD CONSTRAINT "projects_blocks_logo_cloud1_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_logo_cloud1"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_carousel2" ADD CONSTRAINT "projects_blocks_carousel2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_carousel2_locales" ADD CONSTRAINT "projects_blocks_carousel2_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_carousel2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_hero1_2_links" ADD CONSTRAINT "projects_blocks_hero1_2_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_hero1_2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_hero1_2" ADD CONSTRAINT "projects_blocks_hero1_2_image_asset_id_media_id_fk" FOREIGN KEY ("image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects_blocks_hero1_2" ADD CONSTRAINT "projects_blocks_hero1_2_background_svg_pattern_id_media_id_fk" FOREIGN KEY ("background_svg_pattern_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects_blocks_hero1_2" ADD CONSTRAINT "projects_blocks_hero1_2_background_image_asset_id_media_id_fk" FOREIGN KEY ("background_image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects_blocks_hero1_2" ADD CONSTRAINT "projects_blocks_hero1_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_hero2_2_links" ADD CONSTRAINT "projects_blocks_hero2_2_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_hero2_2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_hero2_2" ADD CONSTRAINT "projects_blocks_hero2_2_background_svg_pattern_id_media_id_fk" FOREIGN KEY ("background_svg_pattern_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects_blocks_hero2_2" ADD CONSTRAINT "projects_blocks_hero2_2_background_image_asset_id_media_id_fk" FOREIGN KEY ("background_image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects_blocks_hero2_2" ADD CONSTRAINT "projects_blocks_hero2_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_section_header_2" ADD CONSTRAINT "projects_blocks_section_header_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_split_content_2" ADD CONSTRAINT "projects_blocks_split_content_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_split_image_2" ADD CONSTRAINT "projects_blocks_split_image_2_image_asset_id_media_id_fk" FOREIGN KEY ("image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects_blocks_split_image_2" ADD CONSTRAINT "projects_blocks_split_image_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_split_row_2" ADD CONSTRAINT "projects_blocks_split_row_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_text_section_2" ADD CONSTRAINT "projects_blocks_text_section_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_pictures_2_items" ADD CONSTRAINT "projects_blocks_pictures_2_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects_blocks_pictures_2_items" ADD CONSTRAINT "projects_blocks_pictures_2_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_pictures_2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_pictures_2" ADD CONSTRAINT "projects_blocks_pictures_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_carousel1_2_images" ADD CONSTRAINT "projects_blocks_carousel1_2_images_asset_id_media_id_fk" FOREIGN KEY ("asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects_blocks_carousel1_2_images" ADD CONSTRAINT "projects_blocks_carousel1_2_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_carousel1_2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_carousel1_2" ADD CONSTRAINT "projects_blocks_carousel1_2_background_svg_pattern_id_media_id_fk" FOREIGN KEY ("background_svg_pattern_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects_blocks_carousel1_2" ADD CONSTRAINT "projects_blocks_carousel1_2_background_image_asset_id_media_id_fk" FOREIGN KEY ("background_image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects_blocks_carousel1_2" ADD CONSTRAINT "projects_blocks_carousel1_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_timeline_row_2_timelines" ADD CONSTRAINT "projects_blocks_timeline_row_2_timelines_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_timeline_row_2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_timeline_row_2" ADD CONSTRAINT "projects_blocks_timeline_row_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_faqs_2_faqs" ADD CONSTRAINT "projects_blocks_faqs_2_faqs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_faqs_2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_faqs_2" ADD CONSTRAINT "projects_blocks_faqs_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_content_feed_2_kinds" ADD CONSTRAINT "projects_blocks_content_feed_2_kinds_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."projects_blocks_content_feed_2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_content_feed_2_filters_regions" ADD CONSTRAINT "projects_blocks_content_feed_2_filters_regions_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."projects_blocks_content_feed_2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_content_feed_2" ADD CONSTRAINT "projects_blocks_content_feed_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_key_figures_2_items" ADD CONSTRAINT "projects_blocks_key_figures_2_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_key_figures_2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_key_figures_2" ADD CONSTRAINT "projects_blocks_key_figures_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_chart_2_annotations" ADD CONSTRAINT "projects_blocks_chart_2_annotations_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_chart_2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_chart_2" ADD CONSTRAINT "projects_blocks_chart_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_data_table_2" ADD CONSTRAINT "projects_blocks_data_table_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_events_calendar_2" ADD CONSTRAINT "projects_blocks_events_calendar_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_people_widget_2" ADD CONSTRAINT "projects_blocks_people_widget_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_grid_card_2" ADD CONSTRAINT "projects_blocks_grid_card_2_image_asset_id_media_id_fk" FOREIGN KEY ("image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects_blocks_grid_card_2" ADD CONSTRAINT "projects_blocks_grid_card_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_grid_agenda_2" ADD CONSTRAINT "projects_blocks_grid_agenda_2_agenda_id_agendas_id_fk" FOREIGN KEY ("agenda_id") REFERENCES "public"."agendas"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects_blocks_grid_agenda_2" ADD CONSTRAINT "projects_blocks_grid_agenda_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_grid_news_2" ADD CONSTRAINT "projects_blocks_grid_news_2_news_post_id_news_posts_id_fk" FOREIGN KEY ("news_post_id") REFERENCES "public"."news_posts"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects_blocks_grid_news_2" ADD CONSTRAINT "projects_blocks_grid_news_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_grid_row_2" ADD CONSTRAINT "projects_blocks_grid_row_2_header_image_asset_id_media_id_fk" FOREIGN KEY ("header_image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects_blocks_grid_row_2" ADD CONSTRAINT "projects_blocks_grid_row_2_background_svg_pattern_id_media_id_fk" FOREIGN KEY ("background_svg_pattern_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects_blocks_grid_row_2" ADD CONSTRAINT "projects_blocks_grid_row_2_background_image_asset_id_media_id_fk" FOREIGN KEY ("background_image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects_blocks_grid_row_2" ADD CONSTRAINT "projects_blocks_grid_row_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_region_map_2" ADD CONSTRAINT "projects_blocks_region_map_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_community_carousel_2" ADD CONSTRAINT "projects_blocks_community_carousel_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_atlas_embed_2" ADD CONSTRAINT "projects_blocks_atlas_embed_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_cta1_2_links" ADD CONSTRAINT "projects_blocks_cta1_2_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_cta1_2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_cta1_2" ADD CONSTRAINT "projects_blocks_cta1_2_background_svg_pattern_id_media_id_fk" FOREIGN KEY ("background_svg_pattern_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects_blocks_cta1_2" ADD CONSTRAINT "projects_blocks_cta1_2_background_image_asset_id_media_id_fk" FOREIGN KEY ("background_image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects_blocks_cta1_2" ADD CONSTRAINT "projects_blocks_cta1_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_submit_story_banner_2" ADD CONSTRAINT "projects_blocks_submit_story_banner_2_illustration_asset_id_media_id_fk" FOREIGN KEY ("illustration_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects_blocks_submit_story_banner_2" ADD CONSTRAINT "projects_blocks_submit_story_banner_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_form_newsletter_2" ADD CONSTRAINT "projects_blocks_form_newsletter_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_logo_cloud1_2_images" ADD CONSTRAINT "projects_blocks_logo_cloud1_2_images_asset_id_media_id_fk" FOREIGN KEY ("asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects_blocks_logo_cloud1_2_images" ADD CONSTRAINT "projects_blocks_logo_cloud1_2_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_blocks_logo_cloud1_2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_logo_cloud1_2" ADD CONSTRAINT "projects_blocks_logo_cloud1_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_blocks_carousel2_2" ADD CONSTRAINT "projects_blocks_carousel2_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_regions" ADD CONSTRAINT "projects_regions_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_hero1_links" ADD CONSTRAINT "_projects_v_blocks_hero1_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_hero1"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_hero1_links_locales" ADD CONSTRAINT "_projects_v_blocks_hero1_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_hero1_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_hero1" ADD CONSTRAINT "_projects_v_blocks_hero1_image_asset_id_media_id_fk" FOREIGN KEY ("image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_hero1" ADD CONSTRAINT "_projects_v_blocks_hero1_background_svg_pattern_id_media_id_fk" FOREIGN KEY ("background_svg_pattern_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_hero1" ADD CONSTRAINT "_projects_v_blocks_hero1_background_image_asset_id_media_id_fk" FOREIGN KEY ("background_image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_hero1" ADD CONSTRAINT "_projects_v_blocks_hero1_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_hero1_locales" ADD CONSTRAINT "_projects_v_blocks_hero1_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_hero1"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_hero2_links" ADD CONSTRAINT "_projects_v_blocks_hero2_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_hero2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_hero2_links_locales" ADD CONSTRAINT "_projects_v_blocks_hero2_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_hero2_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_hero2" ADD CONSTRAINT "_projects_v_blocks_hero2_background_svg_pattern_id_media_id_fk" FOREIGN KEY ("background_svg_pattern_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_hero2" ADD CONSTRAINT "_projects_v_blocks_hero2_background_image_asset_id_media_id_fk" FOREIGN KEY ("background_image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_hero2" ADD CONSTRAINT "_projects_v_blocks_hero2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_hero2_locales" ADD CONSTRAINT "_projects_v_blocks_hero2_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_hero2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_section_header" ADD CONSTRAINT "_projects_v_blocks_section_header_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_section_header_locales" ADD CONSTRAINT "_projects_v_blocks_section_header_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_section_header"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_split_content" ADD CONSTRAINT "_projects_v_blocks_split_content_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_split_content_locales" ADD CONSTRAINT "_projects_v_blocks_split_content_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_split_content"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_split_image" ADD CONSTRAINT "_projects_v_blocks_split_image_image_asset_id_media_id_fk" FOREIGN KEY ("image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_split_image" ADD CONSTRAINT "_projects_v_blocks_split_image_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_split_image_locales" ADD CONSTRAINT "_projects_v_blocks_split_image_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_split_image"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_split_row" ADD CONSTRAINT "_projects_v_blocks_split_row_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_text_section" ADD CONSTRAINT "_projects_v_blocks_text_section_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_text_section_locales" ADD CONSTRAINT "_projects_v_blocks_text_section_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_text_section"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_pictures_items" ADD CONSTRAINT "_projects_v_blocks_pictures_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_pictures_items" ADD CONSTRAINT "_projects_v_blocks_pictures_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_pictures"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_pictures_items_locales" ADD CONSTRAINT "_projects_v_blocks_pictures_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_pictures_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_pictures" ADD CONSTRAINT "_projects_v_blocks_pictures_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_pictures_locales" ADD CONSTRAINT "_projects_v_blocks_pictures_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_pictures"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_carousel1_images" ADD CONSTRAINT "_projects_v_blocks_carousel1_images_asset_id_media_id_fk" FOREIGN KEY ("asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_carousel1_images" ADD CONSTRAINT "_projects_v_blocks_carousel1_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_carousel1"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_carousel1_images_locales" ADD CONSTRAINT "_projects_v_blocks_carousel1_images_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_carousel1_images"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_carousel1" ADD CONSTRAINT "_projects_v_blocks_carousel1_background_svg_pattern_id_media_id_fk" FOREIGN KEY ("background_svg_pattern_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_carousel1" ADD CONSTRAINT "_projects_v_blocks_carousel1_background_image_asset_id_media_id_fk" FOREIGN KEY ("background_image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_carousel1" ADD CONSTRAINT "_projects_v_blocks_carousel1_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_carousel1_locales" ADD CONSTRAINT "_projects_v_blocks_carousel1_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_carousel1"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_timeline_row_timelines" ADD CONSTRAINT "_projects_v_blocks_timeline_row_timelines_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_timeline_row"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_timeline_row_timelines_locales" ADD CONSTRAINT "_projects_v_blocks_timeline_row_timelines_locales_parent__fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_timeline_row_timelines"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_timeline_row" ADD CONSTRAINT "_projects_v_blocks_timeline_row_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_faqs_faqs" ADD CONSTRAINT "_projects_v_blocks_faqs_faqs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_faqs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_faqs_faqs_locales" ADD CONSTRAINT "_projects_v_blocks_faqs_faqs_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_faqs_faqs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_faqs" ADD CONSTRAINT "_projects_v_blocks_faqs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_content_feed_kinds" ADD CONSTRAINT "_projects_v_blocks_content_feed_kinds_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_projects_v_blocks_content_feed"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_content_feed_filters_regions" ADD CONSTRAINT "_projects_v_blocks_content_feed_filters_regions_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_projects_v_blocks_content_feed"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_content_feed" ADD CONSTRAINT "_projects_v_blocks_content_feed_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_content_feed_locales" ADD CONSTRAINT "_projects_v_blocks_content_feed_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_content_feed"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_key_figures_items" ADD CONSTRAINT "_projects_v_blocks_key_figures_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_key_figures"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_key_figures_items_locales" ADD CONSTRAINT "_projects_v_blocks_key_figures_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_key_figures_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_key_figures" ADD CONSTRAINT "_projects_v_blocks_key_figures_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_key_figures_locales" ADD CONSTRAINT "_projects_v_blocks_key_figures_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_key_figures"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_chart_annotations" ADD CONSTRAINT "_projects_v_blocks_chart_annotations_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_chart"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_chart" ADD CONSTRAINT "_projects_v_blocks_chart_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_chart_locales" ADD CONSTRAINT "_projects_v_blocks_chart_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_chart"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_data_table" ADD CONSTRAINT "_projects_v_blocks_data_table_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_data_table_locales" ADD CONSTRAINT "_projects_v_blocks_data_table_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_data_table"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_events_calendar" ADD CONSTRAINT "_projects_v_blocks_events_calendar_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_events_calendar_locales" ADD CONSTRAINT "_projects_v_blocks_events_calendar_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_events_calendar"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_people_widget" ADD CONSTRAINT "_projects_v_blocks_people_widget_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_people_widget_locales" ADD CONSTRAINT "_projects_v_blocks_people_widget_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_people_widget"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_grid_card" ADD CONSTRAINT "_projects_v_blocks_grid_card_image_asset_id_media_id_fk" FOREIGN KEY ("image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_grid_card" ADD CONSTRAINT "_projects_v_blocks_grid_card_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_grid_card_locales" ADD CONSTRAINT "_projects_v_blocks_grid_card_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_grid_card"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_grid_agenda" ADD CONSTRAINT "_projects_v_blocks_grid_agenda_agenda_id_agendas_id_fk" FOREIGN KEY ("agenda_id") REFERENCES "public"."agendas"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_grid_agenda" ADD CONSTRAINT "_projects_v_blocks_grid_agenda_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_grid_news" ADD CONSTRAINT "_projects_v_blocks_grid_news_news_post_id_news_posts_id_fk" FOREIGN KEY ("news_post_id") REFERENCES "public"."news_posts"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_grid_news" ADD CONSTRAINT "_projects_v_blocks_grid_news_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_grid_news_locales" ADD CONSTRAINT "_projects_v_blocks_grid_news_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_grid_news"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_grid_row" ADD CONSTRAINT "_projects_v_blocks_grid_row_header_image_asset_id_media_id_fk" FOREIGN KEY ("header_image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_grid_row" ADD CONSTRAINT "_projects_v_blocks_grid_row_background_svg_pattern_id_media_id_fk" FOREIGN KEY ("background_svg_pattern_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_grid_row" ADD CONSTRAINT "_projects_v_blocks_grid_row_background_image_asset_id_media_id_fk" FOREIGN KEY ("background_image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_grid_row" ADD CONSTRAINT "_projects_v_blocks_grid_row_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_grid_row_locales" ADD CONSTRAINT "_projects_v_blocks_grid_row_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_grid_row"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_region_map" ADD CONSTRAINT "_projects_v_blocks_region_map_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_region_map_locales" ADD CONSTRAINT "_projects_v_blocks_region_map_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_region_map"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_community_carousel" ADD CONSTRAINT "_projects_v_blocks_community_carousel_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_community_carousel_locales" ADD CONSTRAINT "_projects_v_blocks_community_carousel_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_community_carousel"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_atlas_embed" ADD CONSTRAINT "_projects_v_blocks_atlas_embed_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_cta1_links" ADD CONSTRAINT "_projects_v_blocks_cta1_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_cta1"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_cta1_links_locales" ADD CONSTRAINT "_projects_v_blocks_cta1_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_cta1_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_cta1" ADD CONSTRAINT "_projects_v_blocks_cta1_background_svg_pattern_id_media_id_fk" FOREIGN KEY ("background_svg_pattern_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_cta1" ADD CONSTRAINT "_projects_v_blocks_cta1_background_image_asset_id_media_id_fk" FOREIGN KEY ("background_image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_cta1" ADD CONSTRAINT "_projects_v_blocks_cta1_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_cta1_locales" ADD CONSTRAINT "_projects_v_blocks_cta1_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_cta1"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_submit_story_banner" ADD CONSTRAINT "_projects_v_blocks_submit_story_banner_illustration_asset_id_media_id_fk" FOREIGN KEY ("illustration_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_submit_story_banner" ADD CONSTRAINT "_projects_v_blocks_submit_story_banner_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_submit_story_banner_locales" ADD CONSTRAINT "_projects_v_blocks_submit_story_banner_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_submit_story_banner"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_form_newsletter" ADD CONSTRAINT "_projects_v_blocks_form_newsletter_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_form_newsletter_locales" ADD CONSTRAINT "_projects_v_blocks_form_newsletter_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_form_newsletter"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_logo_cloud1_images" ADD CONSTRAINT "_projects_v_blocks_logo_cloud1_images_asset_id_media_id_fk" FOREIGN KEY ("asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_logo_cloud1_images" ADD CONSTRAINT "_projects_v_blocks_logo_cloud1_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_logo_cloud1"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_logo_cloud1_images_locales" ADD CONSTRAINT "_projects_v_blocks_logo_cloud1_images_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_logo_cloud1_images"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_logo_cloud1" ADD CONSTRAINT "_projects_v_blocks_logo_cloud1_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_logo_cloud1_locales" ADD CONSTRAINT "_projects_v_blocks_logo_cloud1_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_logo_cloud1"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_carousel2" ADD CONSTRAINT "_projects_v_blocks_carousel2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_carousel2_locales" ADD CONSTRAINT "_projects_v_blocks_carousel2_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_carousel2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_hero1_2_links" ADD CONSTRAINT "_projects_v_blocks_hero1_2_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_hero1_2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_hero1_2" ADD CONSTRAINT "_projects_v_blocks_hero1_2_image_asset_id_media_id_fk" FOREIGN KEY ("image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_hero1_2" ADD CONSTRAINT "_projects_v_blocks_hero1_2_background_svg_pattern_id_media_id_fk" FOREIGN KEY ("background_svg_pattern_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_hero1_2" ADD CONSTRAINT "_projects_v_blocks_hero1_2_background_image_asset_id_media_id_fk" FOREIGN KEY ("background_image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_hero1_2" ADD CONSTRAINT "_projects_v_blocks_hero1_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_hero2_2_links" ADD CONSTRAINT "_projects_v_blocks_hero2_2_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_hero2_2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_hero2_2" ADD CONSTRAINT "_projects_v_blocks_hero2_2_background_svg_pattern_id_media_id_fk" FOREIGN KEY ("background_svg_pattern_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_hero2_2" ADD CONSTRAINT "_projects_v_blocks_hero2_2_background_image_asset_id_media_id_fk" FOREIGN KEY ("background_image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_hero2_2" ADD CONSTRAINT "_projects_v_blocks_hero2_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_section_header_2" ADD CONSTRAINT "_projects_v_blocks_section_header_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_split_content_2" ADD CONSTRAINT "_projects_v_blocks_split_content_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_split_image_2" ADD CONSTRAINT "_projects_v_blocks_split_image_2_image_asset_id_media_id_fk" FOREIGN KEY ("image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_split_image_2" ADD CONSTRAINT "_projects_v_blocks_split_image_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_split_row_2" ADD CONSTRAINT "_projects_v_blocks_split_row_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_text_section_2" ADD CONSTRAINT "_projects_v_blocks_text_section_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_pictures_2_items" ADD CONSTRAINT "_projects_v_blocks_pictures_2_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_pictures_2_items" ADD CONSTRAINT "_projects_v_blocks_pictures_2_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_pictures_2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_pictures_2" ADD CONSTRAINT "_projects_v_blocks_pictures_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_carousel1_2_images" ADD CONSTRAINT "_projects_v_blocks_carousel1_2_images_asset_id_media_id_fk" FOREIGN KEY ("asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_carousel1_2_images" ADD CONSTRAINT "_projects_v_blocks_carousel1_2_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_carousel1_2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_carousel1_2" ADD CONSTRAINT "_projects_v_blocks_carousel1_2_background_svg_pattern_id_media_id_fk" FOREIGN KEY ("background_svg_pattern_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_carousel1_2" ADD CONSTRAINT "_projects_v_blocks_carousel1_2_background_image_asset_id_media_id_fk" FOREIGN KEY ("background_image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_carousel1_2" ADD CONSTRAINT "_projects_v_blocks_carousel1_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_timeline_row_2_timelines" ADD CONSTRAINT "_projects_v_blocks_timeline_row_2_timelines_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_timeline_row_2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_timeline_row_2" ADD CONSTRAINT "_projects_v_blocks_timeline_row_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_faqs_2_faqs" ADD CONSTRAINT "_projects_v_blocks_faqs_2_faqs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_faqs_2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_faqs_2" ADD CONSTRAINT "_projects_v_blocks_faqs_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_content_feed_2_kinds" ADD CONSTRAINT "_projects_v_blocks_content_feed_2_kinds_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_projects_v_blocks_content_feed_2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_content_feed_2_filters_regions" ADD CONSTRAINT "_projects_v_blocks_content_feed_2_filters_regions_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_projects_v_blocks_content_feed_2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_content_feed_2" ADD CONSTRAINT "_projects_v_blocks_content_feed_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_key_figures_2_items" ADD CONSTRAINT "_projects_v_blocks_key_figures_2_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_key_figures_2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_key_figures_2" ADD CONSTRAINT "_projects_v_blocks_key_figures_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_chart_2_annotations" ADD CONSTRAINT "_projects_v_blocks_chart_2_annotations_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_chart_2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_chart_2" ADD CONSTRAINT "_projects_v_blocks_chart_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_data_table_2" ADD CONSTRAINT "_projects_v_blocks_data_table_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_events_calendar_2" ADD CONSTRAINT "_projects_v_blocks_events_calendar_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_people_widget_2" ADD CONSTRAINT "_projects_v_blocks_people_widget_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_grid_card_2" ADD CONSTRAINT "_projects_v_blocks_grid_card_2_image_asset_id_media_id_fk" FOREIGN KEY ("image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_grid_card_2" ADD CONSTRAINT "_projects_v_blocks_grid_card_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_grid_agenda_2" ADD CONSTRAINT "_projects_v_blocks_grid_agenda_2_agenda_id_agendas_id_fk" FOREIGN KEY ("agenda_id") REFERENCES "public"."agendas"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_grid_agenda_2" ADD CONSTRAINT "_projects_v_blocks_grid_agenda_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_grid_news_2" ADD CONSTRAINT "_projects_v_blocks_grid_news_2_news_post_id_news_posts_id_fk" FOREIGN KEY ("news_post_id") REFERENCES "public"."news_posts"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_grid_news_2" ADD CONSTRAINT "_projects_v_blocks_grid_news_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_grid_row_2" ADD CONSTRAINT "_projects_v_blocks_grid_row_2_header_image_asset_id_media_id_fk" FOREIGN KEY ("header_image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_grid_row_2" ADD CONSTRAINT "_projects_v_blocks_grid_row_2_background_svg_pattern_id_media_id_fk" FOREIGN KEY ("background_svg_pattern_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_grid_row_2" ADD CONSTRAINT "_projects_v_blocks_grid_row_2_background_image_asset_id_media_id_fk" FOREIGN KEY ("background_image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_grid_row_2" ADD CONSTRAINT "_projects_v_blocks_grid_row_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_region_map_2" ADD CONSTRAINT "_projects_v_blocks_region_map_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_community_carousel_2" ADD CONSTRAINT "_projects_v_blocks_community_carousel_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_atlas_embed_2" ADD CONSTRAINT "_projects_v_blocks_atlas_embed_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_cta1_2_links" ADD CONSTRAINT "_projects_v_blocks_cta1_2_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_cta1_2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_cta1_2" ADD CONSTRAINT "_projects_v_blocks_cta1_2_background_svg_pattern_id_media_id_fk" FOREIGN KEY ("background_svg_pattern_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_cta1_2" ADD CONSTRAINT "_projects_v_blocks_cta1_2_background_image_asset_id_media_id_fk" FOREIGN KEY ("background_image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_cta1_2" ADD CONSTRAINT "_projects_v_blocks_cta1_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_submit_story_banner_2" ADD CONSTRAINT "_projects_v_blocks_submit_story_banner_2_illustration_asset_id_media_id_fk" FOREIGN KEY ("illustration_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_submit_story_banner_2" ADD CONSTRAINT "_projects_v_blocks_submit_story_banner_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_form_newsletter_2" ADD CONSTRAINT "_projects_v_blocks_form_newsletter_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_logo_cloud1_2_images" ADD CONSTRAINT "_projects_v_blocks_logo_cloud1_2_images_asset_id_media_id_fk" FOREIGN KEY ("asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_logo_cloud1_2_images" ADD CONSTRAINT "_projects_v_blocks_logo_cloud1_2_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_blocks_logo_cloud1_2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_logo_cloud1_2" ADD CONSTRAINT "_projects_v_blocks_logo_cloud1_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_blocks_carousel2_2" ADD CONSTRAINT "_projects_v_blocks_carousel2_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_version_regions" ADD CONSTRAINT "_projects_v_version_regions_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_version_coverage_area" ADD CONSTRAINT "_projects_v_version_coverage_area_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v" ADD CONSTRAINT "_projects_v_parent_id_projects_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."projects"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v" ADD CONSTRAINT "_projects_v_version_cover_image_asset_id_media_id_fk" FOREIGN KEY ("version_cover_image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v" ADD CONSTRAINT "_projects_v_version_lead_organization_id_organizations_id_fk" FOREIGN KEY ("version_lead_organization_id") REFERENCES "public"."organizations"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v" ADD CONSTRAINT "_projects_v_version_logo_asset_id_media_id_fk" FOREIGN KEY ("version_logo_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v" ADD CONSTRAINT "_projects_v_version_og_image_asset_id_media_id_fk" FOREIGN KEY ("version_og_image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v_locales" ADD CONSTRAINT "_projects_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_rels" ADD CONSTRAINT "_projects_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_rels" ADD CONSTRAINT "_projects_v_rels_case_studies_fk" FOREIGN KEY ("case_studies_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_rels" ADD CONSTRAINT "_projects_v_rels_news_posts_fk" FOREIGN KEY ("news_posts_id") REFERENCES "public"."news_posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_rels" ADD CONSTRAINT "_projects_v_rels_events_fk" FOREIGN KEY ("events_id") REFERENCES "public"."events"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_rels" ADD CONSTRAINT "_projects_v_rels_lived_experiences_fk" FOREIGN KEY ("lived_experiences_id") REFERENCES "public"."lived_experiences"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_rels" ADD CONSTRAINT "_projects_v_rels_research_outputs_fk" FOREIGN KEY ("research_outputs_id") REFERENCES "public"."research_outputs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_rels" ADD CONSTRAINT "_projects_v_rels_agendas_fk" FOREIGN KEY ("agendas_id") REFERENCES "public"."agendas"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_rels" ADD CONSTRAINT "_projects_v_rels_regional_communities_fk" FOREIGN KEY ("regional_communities_id") REFERENCES "public"."regional_communities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_rels" ADD CONSTRAINT "_projects_v_rels_tags_fk" FOREIGN KEY ("tags_id") REFERENCES "public"."tags"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_rels" ADD CONSTRAINT "_projects_v_rels_organizations_fk" FOREIGN KEY ("organizations_id") REFERENCES "public"."organizations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_rels" ADD CONSTRAINT "_projects_v_rels_testimonials_fk" FOREIGN KEY ("testimonials_id") REFERENCES "public"."testimonials"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_hero1_links" ADD CONSTRAINT "project_pages_blocks_hero1_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages_blocks_hero1"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_hero1_links_locales" ADD CONSTRAINT "project_pages_blocks_hero1_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages_blocks_hero1_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_hero1" ADD CONSTRAINT "project_pages_blocks_hero1_image_asset_id_media_id_fk" FOREIGN KEY ("image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_hero1" ADD CONSTRAINT "project_pages_blocks_hero1_background_svg_pattern_id_media_id_fk" FOREIGN KEY ("background_svg_pattern_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_hero1" ADD CONSTRAINT "project_pages_blocks_hero1_background_image_asset_id_media_id_fk" FOREIGN KEY ("background_image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_hero1" ADD CONSTRAINT "project_pages_blocks_hero1_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_hero1_locales" ADD CONSTRAINT "project_pages_blocks_hero1_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages_blocks_hero1"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_hero2_links" ADD CONSTRAINT "project_pages_blocks_hero2_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages_blocks_hero2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_hero2_links_locales" ADD CONSTRAINT "project_pages_blocks_hero2_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages_blocks_hero2_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_hero2" ADD CONSTRAINT "project_pages_blocks_hero2_background_svg_pattern_id_media_id_fk" FOREIGN KEY ("background_svg_pattern_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_hero2" ADD CONSTRAINT "project_pages_blocks_hero2_background_image_asset_id_media_id_fk" FOREIGN KEY ("background_image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_hero2" ADD CONSTRAINT "project_pages_blocks_hero2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_hero2_locales" ADD CONSTRAINT "project_pages_blocks_hero2_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages_blocks_hero2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_section_header" ADD CONSTRAINT "project_pages_blocks_section_header_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_section_header_locales" ADD CONSTRAINT "project_pages_blocks_section_header_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages_blocks_section_header"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_split_content" ADD CONSTRAINT "project_pages_blocks_split_content_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_split_content_locales" ADD CONSTRAINT "project_pages_blocks_split_content_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages_blocks_split_content"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_split_image" ADD CONSTRAINT "project_pages_blocks_split_image_image_asset_id_media_id_fk" FOREIGN KEY ("image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_split_image" ADD CONSTRAINT "project_pages_blocks_split_image_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_split_image_locales" ADD CONSTRAINT "project_pages_blocks_split_image_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages_blocks_split_image"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_split_row" ADD CONSTRAINT "project_pages_blocks_split_row_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_text_section" ADD CONSTRAINT "project_pages_blocks_text_section_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_text_section_locales" ADD CONSTRAINT "project_pages_blocks_text_section_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages_blocks_text_section"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_pictures_items" ADD CONSTRAINT "project_pages_blocks_pictures_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_pictures_items" ADD CONSTRAINT "project_pages_blocks_pictures_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages_blocks_pictures"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_pictures_items_locales" ADD CONSTRAINT "project_pages_blocks_pictures_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages_blocks_pictures_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_pictures" ADD CONSTRAINT "project_pages_blocks_pictures_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_pictures_locales" ADD CONSTRAINT "project_pages_blocks_pictures_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages_blocks_pictures"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_carousel1_images" ADD CONSTRAINT "project_pages_blocks_carousel1_images_asset_id_media_id_fk" FOREIGN KEY ("asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_carousel1_images" ADD CONSTRAINT "project_pages_blocks_carousel1_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages_blocks_carousel1"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_carousel1_images_locales" ADD CONSTRAINT "project_pages_blocks_carousel1_images_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages_blocks_carousel1_images"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_carousel1" ADD CONSTRAINT "project_pages_blocks_carousel1_background_svg_pattern_id_media_id_fk" FOREIGN KEY ("background_svg_pattern_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_carousel1" ADD CONSTRAINT "project_pages_blocks_carousel1_background_image_asset_id_media_id_fk" FOREIGN KEY ("background_image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_carousel1" ADD CONSTRAINT "project_pages_blocks_carousel1_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_carousel1_locales" ADD CONSTRAINT "project_pages_blocks_carousel1_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages_blocks_carousel1"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_timeline_row_timelines" ADD CONSTRAINT "project_pages_blocks_timeline_row_timelines_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages_blocks_timeline_row"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_timeline_row_timelines_locales" ADD CONSTRAINT "project_pages_blocks_timeline_row_timelines_locales_paren_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages_blocks_timeline_row_timelines"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_timeline_row" ADD CONSTRAINT "project_pages_blocks_timeline_row_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_faqs_faqs" ADD CONSTRAINT "project_pages_blocks_faqs_faqs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages_blocks_faqs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_faqs_faqs_locales" ADD CONSTRAINT "project_pages_blocks_faqs_faqs_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages_blocks_faqs_faqs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_faqs" ADD CONSTRAINT "project_pages_blocks_faqs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_content_feed_kinds" ADD CONSTRAINT "project_pages_blocks_content_feed_kinds_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."project_pages_blocks_content_feed"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_content_feed_filters_regions" ADD CONSTRAINT "project_pages_blocks_content_feed_filters_regions_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."project_pages_blocks_content_feed"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_content_feed" ADD CONSTRAINT "project_pages_blocks_content_feed_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_content_feed_locales" ADD CONSTRAINT "project_pages_blocks_content_feed_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages_blocks_content_feed"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_key_figures_items" ADD CONSTRAINT "project_pages_blocks_key_figures_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages_blocks_key_figures"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_key_figures_items_locales" ADD CONSTRAINT "project_pages_blocks_key_figures_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages_blocks_key_figures_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_key_figures" ADD CONSTRAINT "project_pages_blocks_key_figures_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_key_figures_locales" ADD CONSTRAINT "project_pages_blocks_key_figures_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages_blocks_key_figures"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_chart_annotations" ADD CONSTRAINT "project_pages_blocks_chart_annotations_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages_blocks_chart"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_chart" ADD CONSTRAINT "project_pages_blocks_chart_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_chart_locales" ADD CONSTRAINT "project_pages_blocks_chart_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages_blocks_chart"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_data_table" ADD CONSTRAINT "project_pages_blocks_data_table_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_data_table_locales" ADD CONSTRAINT "project_pages_blocks_data_table_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages_blocks_data_table"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_events_calendar" ADD CONSTRAINT "project_pages_blocks_events_calendar_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_events_calendar_locales" ADD CONSTRAINT "project_pages_blocks_events_calendar_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages_blocks_events_calendar"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_people_widget" ADD CONSTRAINT "project_pages_blocks_people_widget_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_people_widget_locales" ADD CONSTRAINT "project_pages_blocks_people_widget_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages_blocks_people_widget"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_grid_card" ADD CONSTRAINT "project_pages_blocks_grid_card_image_asset_id_media_id_fk" FOREIGN KEY ("image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_grid_card" ADD CONSTRAINT "project_pages_blocks_grid_card_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_grid_card_locales" ADD CONSTRAINT "project_pages_blocks_grid_card_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages_blocks_grid_card"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_grid_agenda" ADD CONSTRAINT "project_pages_blocks_grid_agenda_agenda_id_agendas_id_fk" FOREIGN KEY ("agenda_id") REFERENCES "public"."agendas"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_grid_agenda" ADD CONSTRAINT "project_pages_blocks_grid_agenda_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_grid_news" ADD CONSTRAINT "project_pages_blocks_grid_news_news_post_id_news_posts_id_fk" FOREIGN KEY ("news_post_id") REFERENCES "public"."news_posts"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_grid_news" ADD CONSTRAINT "project_pages_blocks_grid_news_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_grid_news_locales" ADD CONSTRAINT "project_pages_blocks_grid_news_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages_blocks_grid_news"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_grid_row" ADD CONSTRAINT "project_pages_blocks_grid_row_header_image_asset_id_media_id_fk" FOREIGN KEY ("header_image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_grid_row" ADD CONSTRAINT "project_pages_blocks_grid_row_background_svg_pattern_id_media_id_fk" FOREIGN KEY ("background_svg_pattern_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_grid_row" ADD CONSTRAINT "project_pages_blocks_grid_row_background_image_asset_id_media_id_fk" FOREIGN KEY ("background_image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_grid_row" ADD CONSTRAINT "project_pages_blocks_grid_row_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_grid_row_locales" ADD CONSTRAINT "project_pages_blocks_grid_row_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages_blocks_grid_row"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_region_map" ADD CONSTRAINT "project_pages_blocks_region_map_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_region_map_locales" ADD CONSTRAINT "project_pages_blocks_region_map_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages_blocks_region_map"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_community_carousel" ADD CONSTRAINT "project_pages_blocks_community_carousel_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_community_carousel_locales" ADD CONSTRAINT "project_pages_blocks_community_carousel_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages_blocks_community_carousel"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_atlas_embed" ADD CONSTRAINT "project_pages_blocks_atlas_embed_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_cta1_links" ADD CONSTRAINT "project_pages_blocks_cta1_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages_blocks_cta1"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_cta1_links_locales" ADD CONSTRAINT "project_pages_blocks_cta1_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages_blocks_cta1_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_cta1" ADD CONSTRAINT "project_pages_blocks_cta1_background_svg_pattern_id_media_id_fk" FOREIGN KEY ("background_svg_pattern_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_cta1" ADD CONSTRAINT "project_pages_blocks_cta1_background_image_asset_id_media_id_fk" FOREIGN KEY ("background_image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_cta1" ADD CONSTRAINT "project_pages_blocks_cta1_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_cta1_locales" ADD CONSTRAINT "project_pages_blocks_cta1_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages_blocks_cta1"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_submit_story_banner" ADD CONSTRAINT "project_pages_blocks_submit_story_banner_illustration_asset_id_media_id_fk" FOREIGN KEY ("illustration_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_submit_story_banner" ADD CONSTRAINT "project_pages_blocks_submit_story_banner_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_submit_story_banner_locales" ADD CONSTRAINT "project_pages_blocks_submit_story_banner_locales_parent_i_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages_blocks_submit_story_banner"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_form_newsletter" ADD CONSTRAINT "project_pages_blocks_form_newsletter_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_form_newsletter_locales" ADD CONSTRAINT "project_pages_blocks_form_newsletter_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages_blocks_form_newsletter"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_logo_cloud1_images" ADD CONSTRAINT "project_pages_blocks_logo_cloud1_images_asset_id_media_id_fk" FOREIGN KEY ("asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_logo_cloud1_images" ADD CONSTRAINT "project_pages_blocks_logo_cloud1_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages_blocks_logo_cloud1"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_logo_cloud1_images_locales" ADD CONSTRAINT "project_pages_blocks_logo_cloud1_images_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages_blocks_logo_cloud1_images"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_logo_cloud1" ADD CONSTRAINT "project_pages_blocks_logo_cloud1_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_logo_cloud1_locales" ADD CONSTRAINT "project_pages_blocks_logo_cloud1_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages_blocks_logo_cloud1"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_carousel2" ADD CONSTRAINT "project_pages_blocks_carousel2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_carousel2_locales" ADD CONSTRAINT "project_pages_blocks_carousel2_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages_blocks_carousel2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_hero1_2_links" ADD CONSTRAINT "project_pages_blocks_hero1_2_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages_blocks_hero1_2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_hero1_2" ADD CONSTRAINT "project_pages_blocks_hero1_2_image_asset_id_media_id_fk" FOREIGN KEY ("image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_hero1_2" ADD CONSTRAINT "project_pages_blocks_hero1_2_background_svg_pattern_id_media_id_fk" FOREIGN KEY ("background_svg_pattern_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_hero1_2" ADD CONSTRAINT "project_pages_blocks_hero1_2_background_image_asset_id_media_id_fk" FOREIGN KEY ("background_image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_hero1_2" ADD CONSTRAINT "project_pages_blocks_hero1_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_hero2_2_links" ADD CONSTRAINT "project_pages_blocks_hero2_2_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages_blocks_hero2_2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_hero2_2" ADD CONSTRAINT "project_pages_blocks_hero2_2_background_svg_pattern_id_media_id_fk" FOREIGN KEY ("background_svg_pattern_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_hero2_2" ADD CONSTRAINT "project_pages_blocks_hero2_2_background_image_asset_id_media_id_fk" FOREIGN KEY ("background_image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_hero2_2" ADD CONSTRAINT "project_pages_blocks_hero2_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_section_header_2" ADD CONSTRAINT "project_pages_blocks_section_header_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_split_content_2" ADD CONSTRAINT "project_pages_blocks_split_content_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_split_image_2" ADD CONSTRAINT "project_pages_blocks_split_image_2_image_asset_id_media_id_fk" FOREIGN KEY ("image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_split_image_2" ADD CONSTRAINT "project_pages_blocks_split_image_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_split_row_2" ADD CONSTRAINT "project_pages_blocks_split_row_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_text_section_2" ADD CONSTRAINT "project_pages_blocks_text_section_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_pictures_2_items" ADD CONSTRAINT "project_pages_blocks_pictures_2_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_pictures_2_items" ADD CONSTRAINT "project_pages_blocks_pictures_2_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages_blocks_pictures_2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_pictures_2" ADD CONSTRAINT "project_pages_blocks_pictures_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_carousel1_2_images" ADD CONSTRAINT "project_pages_blocks_carousel1_2_images_asset_id_media_id_fk" FOREIGN KEY ("asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_carousel1_2_images" ADD CONSTRAINT "project_pages_blocks_carousel1_2_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages_blocks_carousel1_2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_carousel1_2" ADD CONSTRAINT "project_pages_blocks_carousel1_2_background_svg_pattern_id_media_id_fk" FOREIGN KEY ("background_svg_pattern_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_carousel1_2" ADD CONSTRAINT "project_pages_blocks_carousel1_2_background_image_asset_id_media_id_fk" FOREIGN KEY ("background_image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_carousel1_2" ADD CONSTRAINT "project_pages_blocks_carousel1_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_timeline_row_2_timelines" ADD CONSTRAINT "project_pages_blocks_timeline_row_2_timelines_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages_blocks_timeline_row_2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_timeline_row_2" ADD CONSTRAINT "project_pages_blocks_timeline_row_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_faqs_2_faqs" ADD CONSTRAINT "project_pages_blocks_faqs_2_faqs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages_blocks_faqs_2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_faqs_2" ADD CONSTRAINT "project_pages_blocks_faqs_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_content_feed_2_kinds" ADD CONSTRAINT "project_pages_blocks_content_feed_2_kinds_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."project_pages_blocks_content_feed_2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_content_feed_2_filters_regions" ADD CONSTRAINT "project_pages_blocks_content_feed_2_filters_regions_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."project_pages_blocks_content_feed_2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_content_feed_2" ADD CONSTRAINT "project_pages_blocks_content_feed_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_key_figures_2_items" ADD CONSTRAINT "project_pages_blocks_key_figures_2_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages_blocks_key_figures_2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_key_figures_2" ADD CONSTRAINT "project_pages_blocks_key_figures_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_chart_2_annotations" ADD CONSTRAINT "project_pages_blocks_chart_2_annotations_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages_blocks_chart_2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_chart_2" ADD CONSTRAINT "project_pages_blocks_chart_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_data_table_2" ADD CONSTRAINT "project_pages_blocks_data_table_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_events_calendar_2" ADD CONSTRAINT "project_pages_blocks_events_calendar_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_people_widget_2" ADD CONSTRAINT "project_pages_blocks_people_widget_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_grid_card_2" ADD CONSTRAINT "project_pages_blocks_grid_card_2_image_asset_id_media_id_fk" FOREIGN KEY ("image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_grid_card_2" ADD CONSTRAINT "project_pages_blocks_grid_card_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_grid_agenda_2" ADD CONSTRAINT "project_pages_blocks_grid_agenda_2_agenda_id_agendas_id_fk" FOREIGN KEY ("agenda_id") REFERENCES "public"."agendas"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_grid_agenda_2" ADD CONSTRAINT "project_pages_blocks_grid_agenda_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_grid_news_2" ADD CONSTRAINT "project_pages_blocks_grid_news_2_news_post_id_news_posts_id_fk" FOREIGN KEY ("news_post_id") REFERENCES "public"."news_posts"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_grid_news_2" ADD CONSTRAINT "project_pages_blocks_grid_news_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_grid_row_2" ADD CONSTRAINT "project_pages_blocks_grid_row_2_header_image_asset_id_media_id_fk" FOREIGN KEY ("header_image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_grid_row_2" ADD CONSTRAINT "project_pages_blocks_grid_row_2_background_svg_pattern_id_media_id_fk" FOREIGN KEY ("background_svg_pattern_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_grid_row_2" ADD CONSTRAINT "project_pages_blocks_grid_row_2_background_image_asset_id_media_id_fk" FOREIGN KEY ("background_image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_grid_row_2" ADD CONSTRAINT "project_pages_blocks_grid_row_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_region_map_2" ADD CONSTRAINT "project_pages_blocks_region_map_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_community_carousel_2" ADD CONSTRAINT "project_pages_blocks_community_carousel_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_atlas_embed_2" ADD CONSTRAINT "project_pages_blocks_atlas_embed_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_cta1_2_links" ADD CONSTRAINT "project_pages_blocks_cta1_2_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages_blocks_cta1_2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_cta1_2" ADD CONSTRAINT "project_pages_blocks_cta1_2_background_svg_pattern_id_media_id_fk" FOREIGN KEY ("background_svg_pattern_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_cta1_2" ADD CONSTRAINT "project_pages_blocks_cta1_2_background_image_asset_id_media_id_fk" FOREIGN KEY ("background_image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_cta1_2" ADD CONSTRAINT "project_pages_blocks_cta1_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_submit_story_banner_2" ADD CONSTRAINT "project_pages_blocks_submit_story_banner_2_illustration_asset_id_media_id_fk" FOREIGN KEY ("illustration_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_submit_story_banner_2" ADD CONSTRAINT "project_pages_blocks_submit_story_banner_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_form_newsletter_2" ADD CONSTRAINT "project_pages_blocks_form_newsletter_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_logo_cloud1_2_images" ADD CONSTRAINT "project_pages_blocks_logo_cloud1_2_images_asset_id_media_id_fk" FOREIGN KEY ("asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_logo_cloud1_2_images" ADD CONSTRAINT "project_pages_blocks_logo_cloud1_2_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages_blocks_logo_cloud1_2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_logo_cloud1_2" ADD CONSTRAINT "project_pages_blocks_logo_cloud1_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_blocks_carousel2_2" ADD CONSTRAINT "project_pages_blocks_carousel2_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages" ADD CONSTRAINT "project_pages_project_id_projects_id_fk" FOREIGN KEY ("project_id") REFERENCES "public"."projects"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "project_pages" ADD CONSTRAINT "project_pages_og_image_asset_id_media_id_fk" FOREIGN KEY ("og_image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "project_pages_locales" ADD CONSTRAINT "project_pages_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."project_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_rels" ADD CONSTRAINT "project_pages_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."project_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_rels" ADD CONSTRAINT "project_pages_rels_case_studies_fk" FOREIGN KEY ("case_studies_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_rels" ADD CONSTRAINT "project_pages_rels_news_posts_fk" FOREIGN KEY ("news_posts_id") REFERENCES "public"."news_posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_rels" ADD CONSTRAINT "project_pages_rels_events_fk" FOREIGN KEY ("events_id") REFERENCES "public"."events"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_rels" ADD CONSTRAINT "project_pages_rels_lived_experiences_fk" FOREIGN KEY ("lived_experiences_id") REFERENCES "public"."lived_experiences"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_rels" ADD CONSTRAINT "project_pages_rels_research_outputs_fk" FOREIGN KEY ("research_outputs_id") REFERENCES "public"."research_outputs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_rels" ADD CONSTRAINT "project_pages_rels_agendas_fk" FOREIGN KEY ("agendas_id") REFERENCES "public"."agendas"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_rels" ADD CONSTRAINT "project_pages_rels_regional_communities_fk" FOREIGN KEY ("regional_communities_id") REFERENCES "public"."regional_communities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_rels" ADD CONSTRAINT "project_pages_rels_tags_fk" FOREIGN KEY ("tags_id") REFERENCES "public"."tags"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_rels" ADD CONSTRAINT "project_pages_rels_organizations_fk" FOREIGN KEY ("organizations_id") REFERENCES "public"."organizations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "project_pages_rels" ADD CONSTRAINT "project_pages_rels_testimonials_fk" FOREIGN KEY ("testimonials_id") REFERENCES "public"."testimonials"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_hero1_links" ADD CONSTRAINT "_project_pages_v_blocks_hero1_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_project_pages_v_blocks_hero1"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_hero1_links_locales" ADD CONSTRAINT "_project_pages_v_blocks_hero1_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_project_pages_v_blocks_hero1_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_hero1" ADD CONSTRAINT "_project_pages_v_blocks_hero1_image_asset_id_media_id_fk" FOREIGN KEY ("image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_hero1" ADD CONSTRAINT "_project_pages_v_blocks_hero1_background_svg_pattern_id_media_id_fk" FOREIGN KEY ("background_svg_pattern_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_hero1" ADD CONSTRAINT "_project_pages_v_blocks_hero1_background_image_asset_id_media_id_fk" FOREIGN KEY ("background_image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_hero1" ADD CONSTRAINT "_project_pages_v_blocks_hero1_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_project_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_hero1_locales" ADD CONSTRAINT "_project_pages_v_blocks_hero1_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_project_pages_v_blocks_hero1"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_hero2_links" ADD CONSTRAINT "_project_pages_v_blocks_hero2_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_project_pages_v_blocks_hero2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_hero2_links_locales" ADD CONSTRAINT "_project_pages_v_blocks_hero2_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_project_pages_v_blocks_hero2_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_hero2" ADD CONSTRAINT "_project_pages_v_blocks_hero2_background_svg_pattern_id_media_id_fk" FOREIGN KEY ("background_svg_pattern_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_hero2" ADD CONSTRAINT "_project_pages_v_blocks_hero2_background_image_asset_id_media_id_fk" FOREIGN KEY ("background_image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_hero2" ADD CONSTRAINT "_project_pages_v_blocks_hero2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_project_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_hero2_locales" ADD CONSTRAINT "_project_pages_v_blocks_hero2_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_project_pages_v_blocks_hero2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_section_header" ADD CONSTRAINT "_project_pages_v_blocks_section_header_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_project_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_section_header_locales" ADD CONSTRAINT "_project_pages_v_blocks_section_header_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_project_pages_v_blocks_section_header"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_split_content" ADD CONSTRAINT "_project_pages_v_blocks_split_content_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_project_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_split_content_locales" ADD CONSTRAINT "_project_pages_v_blocks_split_content_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_project_pages_v_blocks_split_content"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_split_image" ADD CONSTRAINT "_project_pages_v_blocks_split_image_image_asset_id_media_id_fk" FOREIGN KEY ("image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_split_image" ADD CONSTRAINT "_project_pages_v_blocks_split_image_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_project_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_split_image_locales" ADD CONSTRAINT "_project_pages_v_blocks_split_image_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_project_pages_v_blocks_split_image"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_split_row" ADD CONSTRAINT "_project_pages_v_blocks_split_row_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_project_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_text_section" ADD CONSTRAINT "_project_pages_v_blocks_text_section_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_project_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_text_section_locales" ADD CONSTRAINT "_project_pages_v_blocks_text_section_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_project_pages_v_blocks_text_section"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_pictures_items" ADD CONSTRAINT "_project_pages_v_blocks_pictures_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_pictures_items" ADD CONSTRAINT "_project_pages_v_blocks_pictures_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_project_pages_v_blocks_pictures"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_pictures_items_locales" ADD CONSTRAINT "_project_pages_v_blocks_pictures_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_project_pages_v_blocks_pictures_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_pictures" ADD CONSTRAINT "_project_pages_v_blocks_pictures_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_project_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_pictures_locales" ADD CONSTRAINT "_project_pages_v_blocks_pictures_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_project_pages_v_blocks_pictures"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_carousel1_images" ADD CONSTRAINT "_project_pages_v_blocks_carousel1_images_asset_id_media_id_fk" FOREIGN KEY ("asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_carousel1_images" ADD CONSTRAINT "_project_pages_v_blocks_carousel1_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_project_pages_v_blocks_carousel1"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_carousel1_images_locales" ADD CONSTRAINT "_project_pages_v_blocks_carousel1_images_locales_parent_i_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_project_pages_v_blocks_carousel1_images"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_carousel1" ADD CONSTRAINT "_project_pages_v_blocks_carousel1_background_svg_pattern_id_media_id_fk" FOREIGN KEY ("background_svg_pattern_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_carousel1" ADD CONSTRAINT "_project_pages_v_blocks_carousel1_background_image_asset_id_media_id_fk" FOREIGN KEY ("background_image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_carousel1" ADD CONSTRAINT "_project_pages_v_blocks_carousel1_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_project_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_carousel1_locales" ADD CONSTRAINT "_project_pages_v_blocks_carousel1_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_project_pages_v_blocks_carousel1"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_timeline_row_timelines" ADD CONSTRAINT "_project_pages_v_blocks_timeline_row_timelines_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_project_pages_v_blocks_timeline_row"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_timeline_row_timelines_locales" ADD CONSTRAINT "_project_pages_v_blocks_timeline_row_timelines_locales_pa_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_project_pages_v_blocks_timeline_row_timelines"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_timeline_row" ADD CONSTRAINT "_project_pages_v_blocks_timeline_row_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_project_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_faqs_faqs" ADD CONSTRAINT "_project_pages_v_blocks_faqs_faqs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_project_pages_v_blocks_faqs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_faqs_faqs_locales" ADD CONSTRAINT "_project_pages_v_blocks_faqs_faqs_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_project_pages_v_blocks_faqs_faqs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_faqs" ADD CONSTRAINT "_project_pages_v_blocks_faqs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_project_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_content_feed_kinds" ADD CONSTRAINT "_project_pages_v_blocks_content_feed_kinds_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_project_pages_v_blocks_content_feed"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_content_feed_filters_regions" ADD CONSTRAINT "_project_pages_v_blocks_content_feed_filters_regions_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_project_pages_v_blocks_content_feed"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_content_feed" ADD CONSTRAINT "_project_pages_v_blocks_content_feed_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_project_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_content_feed_locales" ADD CONSTRAINT "_project_pages_v_blocks_content_feed_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_project_pages_v_blocks_content_feed"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_key_figures_items" ADD CONSTRAINT "_project_pages_v_blocks_key_figures_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_project_pages_v_blocks_key_figures"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_key_figures_items_locales" ADD CONSTRAINT "_project_pages_v_blocks_key_figures_items_locales_parent__fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_project_pages_v_blocks_key_figures_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_key_figures" ADD CONSTRAINT "_project_pages_v_blocks_key_figures_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_project_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_key_figures_locales" ADD CONSTRAINT "_project_pages_v_blocks_key_figures_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_project_pages_v_blocks_key_figures"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_chart_annotations" ADD CONSTRAINT "_project_pages_v_blocks_chart_annotations_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_project_pages_v_blocks_chart"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_chart" ADD CONSTRAINT "_project_pages_v_blocks_chart_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_project_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_chart_locales" ADD CONSTRAINT "_project_pages_v_blocks_chart_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_project_pages_v_blocks_chart"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_data_table" ADD CONSTRAINT "_project_pages_v_blocks_data_table_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_project_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_data_table_locales" ADD CONSTRAINT "_project_pages_v_blocks_data_table_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_project_pages_v_blocks_data_table"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_events_calendar" ADD CONSTRAINT "_project_pages_v_blocks_events_calendar_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_project_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_events_calendar_locales" ADD CONSTRAINT "_project_pages_v_blocks_events_calendar_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_project_pages_v_blocks_events_calendar"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_people_widget" ADD CONSTRAINT "_project_pages_v_blocks_people_widget_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_project_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_people_widget_locales" ADD CONSTRAINT "_project_pages_v_blocks_people_widget_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_project_pages_v_blocks_people_widget"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_grid_card" ADD CONSTRAINT "_project_pages_v_blocks_grid_card_image_asset_id_media_id_fk" FOREIGN KEY ("image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_grid_card" ADD CONSTRAINT "_project_pages_v_blocks_grid_card_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_project_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_grid_card_locales" ADD CONSTRAINT "_project_pages_v_blocks_grid_card_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_project_pages_v_blocks_grid_card"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_grid_agenda" ADD CONSTRAINT "_project_pages_v_blocks_grid_agenda_agenda_id_agendas_id_fk" FOREIGN KEY ("agenda_id") REFERENCES "public"."agendas"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_grid_agenda" ADD CONSTRAINT "_project_pages_v_blocks_grid_agenda_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_project_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_grid_news" ADD CONSTRAINT "_project_pages_v_blocks_grid_news_news_post_id_news_posts_id_fk" FOREIGN KEY ("news_post_id") REFERENCES "public"."news_posts"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_grid_news" ADD CONSTRAINT "_project_pages_v_blocks_grid_news_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_project_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_grid_news_locales" ADD CONSTRAINT "_project_pages_v_blocks_grid_news_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_project_pages_v_blocks_grid_news"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_grid_row" ADD CONSTRAINT "_project_pages_v_blocks_grid_row_header_image_asset_id_media_id_fk" FOREIGN KEY ("header_image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_grid_row" ADD CONSTRAINT "_project_pages_v_blocks_grid_row_background_svg_pattern_id_media_id_fk" FOREIGN KEY ("background_svg_pattern_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_grid_row" ADD CONSTRAINT "_project_pages_v_blocks_grid_row_background_image_asset_id_media_id_fk" FOREIGN KEY ("background_image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_grid_row" ADD CONSTRAINT "_project_pages_v_blocks_grid_row_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_project_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_grid_row_locales" ADD CONSTRAINT "_project_pages_v_blocks_grid_row_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_project_pages_v_blocks_grid_row"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_region_map" ADD CONSTRAINT "_project_pages_v_blocks_region_map_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_project_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_region_map_locales" ADD CONSTRAINT "_project_pages_v_blocks_region_map_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_project_pages_v_blocks_region_map"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_community_carousel" ADD CONSTRAINT "_project_pages_v_blocks_community_carousel_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_project_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_community_carousel_locales" ADD CONSTRAINT "_project_pages_v_blocks_community_carousel_locales_parent_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_project_pages_v_blocks_community_carousel"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_atlas_embed" ADD CONSTRAINT "_project_pages_v_blocks_atlas_embed_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_project_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_cta1_links" ADD CONSTRAINT "_project_pages_v_blocks_cta1_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_project_pages_v_blocks_cta1"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_cta1_links_locales" ADD CONSTRAINT "_project_pages_v_blocks_cta1_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_project_pages_v_blocks_cta1_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_cta1" ADD CONSTRAINT "_project_pages_v_blocks_cta1_background_svg_pattern_id_media_id_fk" FOREIGN KEY ("background_svg_pattern_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_cta1" ADD CONSTRAINT "_project_pages_v_blocks_cta1_background_image_asset_id_media_id_fk" FOREIGN KEY ("background_image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_cta1" ADD CONSTRAINT "_project_pages_v_blocks_cta1_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_project_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_cta1_locales" ADD CONSTRAINT "_project_pages_v_blocks_cta1_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_project_pages_v_blocks_cta1"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_submit_story_banner" ADD CONSTRAINT "_project_pages_v_blocks_submit_story_banner_illustration_asset_id_media_id_fk" FOREIGN KEY ("illustration_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_submit_story_banner" ADD CONSTRAINT "_project_pages_v_blocks_submit_story_banner_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_project_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_submit_story_banner_locales" ADD CONSTRAINT "_project_pages_v_blocks_submit_story_banner_locales_paren_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_project_pages_v_blocks_submit_story_banner"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_form_newsletter" ADD CONSTRAINT "_project_pages_v_blocks_form_newsletter_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_project_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_form_newsletter_locales" ADD CONSTRAINT "_project_pages_v_blocks_form_newsletter_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_project_pages_v_blocks_form_newsletter"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_logo_cloud1_images" ADD CONSTRAINT "_project_pages_v_blocks_logo_cloud1_images_asset_id_media_id_fk" FOREIGN KEY ("asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_logo_cloud1_images" ADD CONSTRAINT "_project_pages_v_blocks_logo_cloud1_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_project_pages_v_blocks_logo_cloud1"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_logo_cloud1_images_locales" ADD CONSTRAINT "_project_pages_v_blocks_logo_cloud1_images_locales_parent_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_project_pages_v_blocks_logo_cloud1_images"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_logo_cloud1" ADD CONSTRAINT "_project_pages_v_blocks_logo_cloud1_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_project_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_logo_cloud1_locales" ADD CONSTRAINT "_project_pages_v_blocks_logo_cloud1_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_project_pages_v_blocks_logo_cloud1"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_carousel2" ADD CONSTRAINT "_project_pages_v_blocks_carousel2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_project_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_carousel2_locales" ADD CONSTRAINT "_project_pages_v_blocks_carousel2_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_project_pages_v_blocks_carousel2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_hero1_2_links" ADD CONSTRAINT "_project_pages_v_blocks_hero1_2_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_project_pages_v_blocks_hero1_2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_hero1_2" ADD CONSTRAINT "_project_pages_v_blocks_hero1_2_image_asset_id_media_id_fk" FOREIGN KEY ("image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_hero1_2" ADD CONSTRAINT "_project_pages_v_blocks_hero1_2_background_svg_pattern_id_media_id_fk" FOREIGN KEY ("background_svg_pattern_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_hero1_2" ADD CONSTRAINT "_project_pages_v_blocks_hero1_2_background_image_asset_id_media_id_fk" FOREIGN KEY ("background_image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_hero1_2" ADD CONSTRAINT "_project_pages_v_blocks_hero1_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_project_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_hero2_2_links" ADD CONSTRAINT "_project_pages_v_blocks_hero2_2_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_project_pages_v_blocks_hero2_2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_hero2_2" ADD CONSTRAINT "_project_pages_v_blocks_hero2_2_background_svg_pattern_id_media_id_fk" FOREIGN KEY ("background_svg_pattern_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_hero2_2" ADD CONSTRAINT "_project_pages_v_blocks_hero2_2_background_image_asset_id_media_id_fk" FOREIGN KEY ("background_image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_hero2_2" ADD CONSTRAINT "_project_pages_v_blocks_hero2_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_project_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_section_header_2" ADD CONSTRAINT "_project_pages_v_blocks_section_header_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_project_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_split_content_2" ADD CONSTRAINT "_project_pages_v_blocks_split_content_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_project_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_split_image_2" ADD CONSTRAINT "_project_pages_v_blocks_split_image_2_image_asset_id_media_id_fk" FOREIGN KEY ("image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_split_image_2" ADD CONSTRAINT "_project_pages_v_blocks_split_image_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_project_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_split_row_2" ADD CONSTRAINT "_project_pages_v_blocks_split_row_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_project_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_text_section_2" ADD CONSTRAINT "_project_pages_v_blocks_text_section_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_project_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_pictures_2_items" ADD CONSTRAINT "_project_pages_v_blocks_pictures_2_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_pictures_2_items" ADD CONSTRAINT "_project_pages_v_blocks_pictures_2_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_project_pages_v_blocks_pictures_2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_pictures_2" ADD CONSTRAINT "_project_pages_v_blocks_pictures_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_project_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_carousel1_2_images" ADD CONSTRAINT "_project_pages_v_blocks_carousel1_2_images_asset_id_media_id_fk" FOREIGN KEY ("asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_carousel1_2_images" ADD CONSTRAINT "_project_pages_v_blocks_carousel1_2_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_project_pages_v_blocks_carousel1_2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_carousel1_2" ADD CONSTRAINT "_project_pages_v_blocks_carousel1_2_background_svg_pattern_id_media_id_fk" FOREIGN KEY ("background_svg_pattern_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_carousel1_2" ADD CONSTRAINT "_project_pages_v_blocks_carousel1_2_background_image_asset_id_media_id_fk" FOREIGN KEY ("background_image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_carousel1_2" ADD CONSTRAINT "_project_pages_v_blocks_carousel1_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_project_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_timeline_row_2_timelines" ADD CONSTRAINT "_project_pages_v_blocks_timeline_row_2_timelines_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_project_pages_v_blocks_timeline_row_2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_timeline_row_2" ADD CONSTRAINT "_project_pages_v_blocks_timeline_row_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_project_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_faqs_2_faqs" ADD CONSTRAINT "_project_pages_v_blocks_faqs_2_faqs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_project_pages_v_blocks_faqs_2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_faqs_2" ADD CONSTRAINT "_project_pages_v_blocks_faqs_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_project_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_content_feed_2_kinds" ADD CONSTRAINT "_project_pages_v_blocks_content_feed_2_kinds_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_project_pages_v_blocks_content_feed_2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_content_feed_2_filters_regions" ADD CONSTRAINT "_project_pages_v_blocks_content_feed_2_filters_regions_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_project_pages_v_blocks_content_feed_2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_content_feed_2" ADD CONSTRAINT "_project_pages_v_blocks_content_feed_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_project_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_key_figures_2_items" ADD CONSTRAINT "_project_pages_v_blocks_key_figures_2_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_project_pages_v_blocks_key_figures_2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_key_figures_2" ADD CONSTRAINT "_project_pages_v_blocks_key_figures_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_project_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_chart_2_annotations" ADD CONSTRAINT "_project_pages_v_blocks_chart_2_annotations_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_project_pages_v_blocks_chart_2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_chart_2" ADD CONSTRAINT "_project_pages_v_blocks_chart_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_project_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_data_table_2" ADD CONSTRAINT "_project_pages_v_blocks_data_table_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_project_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_events_calendar_2" ADD CONSTRAINT "_project_pages_v_blocks_events_calendar_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_project_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_people_widget_2" ADD CONSTRAINT "_project_pages_v_blocks_people_widget_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_project_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_grid_card_2" ADD CONSTRAINT "_project_pages_v_blocks_grid_card_2_image_asset_id_media_id_fk" FOREIGN KEY ("image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_grid_card_2" ADD CONSTRAINT "_project_pages_v_blocks_grid_card_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_project_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_grid_agenda_2" ADD CONSTRAINT "_project_pages_v_blocks_grid_agenda_2_agenda_id_agendas_id_fk" FOREIGN KEY ("agenda_id") REFERENCES "public"."agendas"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_grid_agenda_2" ADD CONSTRAINT "_project_pages_v_blocks_grid_agenda_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_project_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_grid_news_2" ADD CONSTRAINT "_project_pages_v_blocks_grid_news_2_news_post_id_news_posts_id_fk" FOREIGN KEY ("news_post_id") REFERENCES "public"."news_posts"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_grid_news_2" ADD CONSTRAINT "_project_pages_v_blocks_grid_news_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_project_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_grid_row_2" ADD CONSTRAINT "_project_pages_v_blocks_grid_row_2_header_image_asset_id_media_id_fk" FOREIGN KEY ("header_image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_grid_row_2" ADD CONSTRAINT "_project_pages_v_blocks_grid_row_2_background_svg_pattern_id_media_id_fk" FOREIGN KEY ("background_svg_pattern_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_grid_row_2" ADD CONSTRAINT "_project_pages_v_blocks_grid_row_2_background_image_asset_id_media_id_fk" FOREIGN KEY ("background_image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_grid_row_2" ADD CONSTRAINT "_project_pages_v_blocks_grid_row_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_project_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_region_map_2" ADD CONSTRAINT "_project_pages_v_blocks_region_map_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_project_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_community_carousel_2" ADD CONSTRAINT "_project_pages_v_blocks_community_carousel_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_project_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_atlas_embed_2" ADD CONSTRAINT "_project_pages_v_blocks_atlas_embed_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_project_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_cta1_2_links" ADD CONSTRAINT "_project_pages_v_blocks_cta1_2_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_project_pages_v_blocks_cta1_2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_cta1_2" ADD CONSTRAINT "_project_pages_v_blocks_cta1_2_background_svg_pattern_id_media_id_fk" FOREIGN KEY ("background_svg_pattern_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_cta1_2" ADD CONSTRAINT "_project_pages_v_blocks_cta1_2_background_image_asset_id_media_id_fk" FOREIGN KEY ("background_image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_cta1_2" ADD CONSTRAINT "_project_pages_v_blocks_cta1_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_project_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_submit_story_banner_2" ADD CONSTRAINT "_project_pages_v_blocks_submit_story_banner_2_illustration_asset_id_media_id_fk" FOREIGN KEY ("illustration_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_submit_story_banner_2" ADD CONSTRAINT "_project_pages_v_blocks_submit_story_banner_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_project_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_form_newsletter_2" ADD CONSTRAINT "_project_pages_v_blocks_form_newsletter_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_project_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_logo_cloud1_2_images" ADD CONSTRAINT "_project_pages_v_blocks_logo_cloud1_2_images_asset_id_media_id_fk" FOREIGN KEY ("asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_logo_cloud1_2_images" ADD CONSTRAINT "_project_pages_v_blocks_logo_cloud1_2_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_project_pages_v_blocks_logo_cloud1_2"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_logo_cloud1_2" ADD CONSTRAINT "_project_pages_v_blocks_logo_cloud1_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_project_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_blocks_carousel2_2" ADD CONSTRAINT "_project_pages_v_blocks_carousel2_2_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_project_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v" ADD CONSTRAINT "_project_pages_v_parent_id_project_pages_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."project_pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_project_pages_v" ADD CONSTRAINT "_project_pages_v_version_project_id_projects_id_fk" FOREIGN KEY ("version_project_id") REFERENCES "public"."projects"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_project_pages_v" ADD CONSTRAINT "_project_pages_v_version_og_image_asset_id_media_id_fk" FOREIGN KEY ("version_og_image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_project_pages_v_locales" ADD CONSTRAINT "_project_pages_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_project_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_rels" ADD CONSTRAINT "_project_pages_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_project_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_rels" ADD CONSTRAINT "_project_pages_v_rels_case_studies_fk" FOREIGN KEY ("case_studies_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_rels" ADD CONSTRAINT "_project_pages_v_rels_news_posts_fk" FOREIGN KEY ("news_posts_id") REFERENCES "public"."news_posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_rels" ADD CONSTRAINT "_project_pages_v_rels_events_fk" FOREIGN KEY ("events_id") REFERENCES "public"."events"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_rels" ADD CONSTRAINT "_project_pages_v_rels_lived_experiences_fk" FOREIGN KEY ("lived_experiences_id") REFERENCES "public"."lived_experiences"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_rels" ADD CONSTRAINT "_project_pages_v_rels_research_outputs_fk" FOREIGN KEY ("research_outputs_id") REFERENCES "public"."research_outputs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_rels" ADD CONSTRAINT "_project_pages_v_rels_agendas_fk" FOREIGN KEY ("agendas_id") REFERENCES "public"."agendas"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_rels" ADD CONSTRAINT "_project_pages_v_rels_regional_communities_fk" FOREIGN KEY ("regional_communities_id") REFERENCES "public"."regional_communities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_rels" ADD CONSTRAINT "_project_pages_v_rels_tags_fk" FOREIGN KEY ("tags_id") REFERENCES "public"."tags"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_rels" ADD CONSTRAINT "_project_pages_v_rels_organizations_fk" FOREIGN KEY ("organizations_id") REFERENCES "public"."organizations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_project_pages_v_rels" ADD CONSTRAINT "_project_pages_v_rels_testimonials_fk" FOREIGN KEY ("testimonials_id") REFERENCES "public"."testimonials"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "projects_blocks_hero1_links_order_idx" ON "projects_blocks_hero1_links" USING btree ("_order");
  CREATE INDEX "projects_blocks_hero1_links_parent_id_idx" ON "projects_blocks_hero1_links" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "projects_blocks_hero1_links_locales_locale_parent_id_unique" ON "projects_blocks_hero1_links_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "projects_blocks_hero1_order_idx" ON "projects_blocks_hero1" USING btree ("_order");
  CREATE INDEX "projects_blocks_hero1_parent_id_idx" ON "projects_blocks_hero1" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_hero1_path_idx" ON "projects_blocks_hero1" USING btree ("_path");
  CREATE INDEX "projects_blocks_hero1_image_image_asset_idx" ON "projects_blocks_hero1" USING btree ("image_asset_id");
  CREATE INDEX "projects_blocks_hero1_background_background_svg_pattern_idx" ON "projects_blocks_hero1" USING btree ("background_svg_pattern_id");
  CREATE INDEX "projects_blocks_hero1_background_image_background_image__idx" ON "projects_blocks_hero1" USING btree ("background_image_asset_id");
  CREATE UNIQUE INDEX "projects_blocks_hero1_locales_locale_parent_id_unique" ON "projects_blocks_hero1_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "projects_blocks_hero2_links_order_idx" ON "projects_blocks_hero2_links" USING btree ("_order");
  CREATE INDEX "projects_blocks_hero2_links_parent_id_idx" ON "projects_blocks_hero2_links" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "projects_blocks_hero2_links_locales_locale_parent_id_unique" ON "projects_blocks_hero2_links_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "projects_blocks_hero2_order_idx" ON "projects_blocks_hero2" USING btree ("_order");
  CREATE INDEX "projects_blocks_hero2_parent_id_idx" ON "projects_blocks_hero2" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_hero2_path_idx" ON "projects_blocks_hero2" USING btree ("_path");
  CREATE INDEX "projects_blocks_hero2_background_background_svg_pattern_idx" ON "projects_blocks_hero2" USING btree ("background_svg_pattern_id");
  CREATE INDEX "projects_blocks_hero2_background_image_background_image__idx" ON "projects_blocks_hero2" USING btree ("background_image_asset_id");
  CREATE UNIQUE INDEX "projects_blocks_hero2_locales_locale_parent_id_unique" ON "projects_blocks_hero2_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "projects_blocks_section_header_order_idx" ON "projects_blocks_section_header" USING btree ("_order");
  CREATE INDEX "projects_blocks_section_header_parent_id_idx" ON "projects_blocks_section_header" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_section_header_path_idx" ON "projects_blocks_section_header" USING btree ("_path");
  CREATE UNIQUE INDEX "projects_blocks_section_header_locales_locale_parent_id_uniq" ON "projects_blocks_section_header_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "projects_blocks_split_content_order_idx" ON "projects_blocks_split_content" USING btree ("_order");
  CREATE INDEX "projects_blocks_split_content_parent_id_idx" ON "projects_blocks_split_content" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_split_content_path_idx" ON "projects_blocks_split_content" USING btree ("_path");
  CREATE UNIQUE INDEX "projects_blocks_split_content_locales_locale_parent_id_uniqu" ON "projects_blocks_split_content_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "projects_blocks_split_image_order_idx" ON "projects_blocks_split_image" USING btree ("_order");
  CREATE INDEX "projects_blocks_split_image_parent_id_idx" ON "projects_blocks_split_image" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_split_image_path_idx" ON "projects_blocks_split_image" USING btree ("_path");
  CREATE INDEX "projects_blocks_split_image_image_image_asset_idx" ON "projects_blocks_split_image" USING btree ("image_asset_id");
  CREATE UNIQUE INDEX "projects_blocks_split_image_locales_locale_parent_id_unique" ON "projects_blocks_split_image_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "projects_blocks_split_row_order_idx" ON "projects_blocks_split_row" USING btree ("_order");
  CREATE INDEX "projects_blocks_split_row_parent_id_idx" ON "projects_blocks_split_row" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_split_row_path_idx" ON "projects_blocks_split_row" USING btree ("_path");
  CREATE INDEX "projects_blocks_text_section_order_idx" ON "projects_blocks_text_section" USING btree ("_order");
  CREATE INDEX "projects_blocks_text_section_parent_id_idx" ON "projects_blocks_text_section" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_text_section_path_idx" ON "projects_blocks_text_section" USING btree ("_path");
  CREATE UNIQUE INDEX "projects_blocks_text_section_locales_locale_parent_id_unique" ON "projects_blocks_text_section_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "projects_blocks_pictures_items_order_idx" ON "projects_blocks_pictures_items" USING btree ("_order");
  CREATE INDEX "projects_blocks_pictures_items_parent_id_idx" ON "projects_blocks_pictures_items" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_pictures_items_image_idx" ON "projects_blocks_pictures_items" USING btree ("image_id");
  CREATE UNIQUE INDEX "projects_blocks_pictures_items_locales_locale_parent_id_uniq" ON "projects_blocks_pictures_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "projects_blocks_pictures_order_idx" ON "projects_blocks_pictures" USING btree ("_order");
  CREATE INDEX "projects_blocks_pictures_parent_id_idx" ON "projects_blocks_pictures" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_pictures_path_idx" ON "projects_blocks_pictures" USING btree ("_path");
  CREATE UNIQUE INDEX "projects_blocks_pictures_locales_locale_parent_id_unique" ON "projects_blocks_pictures_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "projects_blocks_carousel1_images_order_idx" ON "projects_blocks_carousel1_images" USING btree ("_order");
  CREATE INDEX "projects_blocks_carousel1_images_parent_id_idx" ON "projects_blocks_carousel1_images" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_carousel1_images_asset_idx" ON "projects_blocks_carousel1_images" USING btree ("asset_id");
  CREATE UNIQUE INDEX "projects_blocks_carousel1_images_locales_locale_parent_id_un" ON "projects_blocks_carousel1_images_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "projects_blocks_carousel1_order_idx" ON "projects_blocks_carousel1" USING btree ("_order");
  CREATE INDEX "projects_blocks_carousel1_parent_id_idx" ON "projects_blocks_carousel1" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_carousel1_path_idx" ON "projects_blocks_carousel1" USING btree ("_path");
  CREATE INDEX "projects_blocks_carousel1_background_background_svg_patt_idx" ON "projects_blocks_carousel1" USING btree ("background_svg_pattern_id");
  CREATE INDEX "projects_blocks_carousel1_background_image_background_im_idx" ON "projects_blocks_carousel1" USING btree ("background_image_asset_id");
  CREATE UNIQUE INDEX "projects_blocks_carousel1_locales_locale_parent_id_unique" ON "projects_blocks_carousel1_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "projects_blocks_timeline_row_timelines_order_idx" ON "projects_blocks_timeline_row_timelines" USING btree ("_order");
  CREATE INDEX "projects_blocks_timeline_row_timelines_parent_id_idx" ON "projects_blocks_timeline_row_timelines" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "projects_blocks_timeline_row_timelines_locales_locale_parent" ON "projects_blocks_timeline_row_timelines_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "projects_blocks_timeline_row_order_idx" ON "projects_blocks_timeline_row" USING btree ("_order");
  CREATE INDEX "projects_blocks_timeline_row_parent_id_idx" ON "projects_blocks_timeline_row" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_timeline_row_path_idx" ON "projects_blocks_timeline_row" USING btree ("_path");
  CREATE INDEX "projects_blocks_faqs_faqs_order_idx" ON "projects_blocks_faqs_faqs" USING btree ("_order");
  CREATE INDEX "projects_blocks_faqs_faqs_parent_id_idx" ON "projects_blocks_faqs_faqs" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "projects_blocks_faqs_faqs_locales_locale_parent_id_unique" ON "projects_blocks_faqs_faqs_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "projects_blocks_faqs_order_idx" ON "projects_blocks_faqs" USING btree ("_order");
  CREATE INDEX "projects_blocks_faqs_parent_id_idx" ON "projects_blocks_faqs" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_faqs_path_idx" ON "projects_blocks_faqs" USING btree ("_path");
  CREATE INDEX "projects_blocks_content_feed_kinds_order_idx" ON "projects_blocks_content_feed_kinds" USING btree ("order");
  CREATE INDEX "projects_blocks_content_feed_kinds_parent_idx" ON "projects_blocks_content_feed_kinds" USING btree ("parent_id");
  CREATE INDEX "projects_blocks_content_feed_filters_regions_order_idx" ON "projects_blocks_content_feed_filters_regions" USING btree ("order");
  CREATE INDEX "projects_blocks_content_feed_filters_regions_parent_idx" ON "projects_blocks_content_feed_filters_regions" USING btree ("parent_id");
  CREATE INDEX "projects_blocks_content_feed_order_idx" ON "projects_blocks_content_feed" USING btree ("_order");
  CREATE INDEX "projects_blocks_content_feed_parent_id_idx" ON "projects_blocks_content_feed" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_content_feed_path_idx" ON "projects_blocks_content_feed" USING btree ("_path");
  CREATE UNIQUE INDEX "projects_blocks_content_feed_locales_locale_parent_id_unique" ON "projects_blocks_content_feed_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "projects_blocks_key_figures_items_order_idx" ON "projects_blocks_key_figures_items" USING btree ("_order");
  CREATE INDEX "projects_blocks_key_figures_items_parent_id_idx" ON "projects_blocks_key_figures_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "projects_blocks_key_figures_items_locales_locale_parent_id_u" ON "projects_blocks_key_figures_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "projects_blocks_key_figures_order_idx" ON "projects_blocks_key_figures" USING btree ("_order");
  CREATE INDEX "projects_blocks_key_figures_parent_id_idx" ON "projects_blocks_key_figures" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_key_figures_path_idx" ON "projects_blocks_key_figures" USING btree ("_path");
  CREATE UNIQUE INDEX "projects_blocks_key_figures_locales_locale_parent_id_unique" ON "projects_blocks_key_figures_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "projects_blocks_chart_annotations_order_idx" ON "projects_blocks_chart_annotations" USING btree ("_order");
  CREATE INDEX "projects_blocks_chart_annotations_parent_id_idx" ON "projects_blocks_chart_annotations" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_chart_order_idx" ON "projects_blocks_chart" USING btree ("_order");
  CREATE INDEX "projects_blocks_chart_parent_id_idx" ON "projects_blocks_chart" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_chart_path_idx" ON "projects_blocks_chart" USING btree ("_path");
  CREATE UNIQUE INDEX "projects_blocks_chart_locales_locale_parent_id_unique" ON "projects_blocks_chart_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "projects_blocks_data_table_order_idx" ON "projects_blocks_data_table" USING btree ("_order");
  CREATE INDEX "projects_blocks_data_table_parent_id_idx" ON "projects_blocks_data_table" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_data_table_path_idx" ON "projects_blocks_data_table" USING btree ("_path");
  CREATE UNIQUE INDEX "projects_blocks_data_table_locales_locale_parent_id_unique" ON "projects_blocks_data_table_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "projects_blocks_events_calendar_order_idx" ON "projects_blocks_events_calendar" USING btree ("_order");
  CREATE INDEX "projects_blocks_events_calendar_parent_id_idx" ON "projects_blocks_events_calendar" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_events_calendar_path_idx" ON "projects_blocks_events_calendar" USING btree ("_path");
  CREATE UNIQUE INDEX "projects_blocks_events_calendar_locales_locale_parent_id_uni" ON "projects_blocks_events_calendar_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "projects_blocks_people_widget_order_idx" ON "projects_blocks_people_widget" USING btree ("_order");
  CREATE INDEX "projects_blocks_people_widget_parent_id_idx" ON "projects_blocks_people_widget" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_people_widget_path_idx" ON "projects_blocks_people_widget" USING btree ("_path");
  CREATE UNIQUE INDEX "projects_blocks_people_widget_locales_locale_parent_id_uniqu" ON "projects_blocks_people_widget_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "projects_blocks_grid_card_order_idx" ON "projects_blocks_grid_card" USING btree ("_order");
  CREATE INDEX "projects_blocks_grid_card_parent_id_idx" ON "projects_blocks_grid_card" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_grid_card_path_idx" ON "projects_blocks_grid_card" USING btree ("_path");
  CREATE INDEX "projects_blocks_grid_card_image_image_asset_idx" ON "projects_blocks_grid_card" USING btree ("image_asset_id");
  CREATE UNIQUE INDEX "projects_blocks_grid_card_locales_locale_parent_id_unique" ON "projects_blocks_grid_card_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "projects_blocks_grid_agenda_order_idx" ON "projects_blocks_grid_agenda" USING btree ("_order");
  CREATE INDEX "projects_blocks_grid_agenda_parent_id_idx" ON "projects_blocks_grid_agenda" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_grid_agenda_path_idx" ON "projects_blocks_grid_agenda" USING btree ("_path");
  CREATE INDEX "projects_blocks_grid_agenda_agenda_idx" ON "projects_blocks_grid_agenda" USING btree ("agenda_id");
  CREATE INDEX "projects_blocks_grid_news_order_idx" ON "projects_blocks_grid_news" USING btree ("_order");
  CREATE INDEX "projects_blocks_grid_news_parent_id_idx" ON "projects_blocks_grid_news" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_grid_news_path_idx" ON "projects_blocks_grid_news" USING btree ("_path");
  CREATE INDEX "projects_blocks_grid_news_news_post_idx" ON "projects_blocks_grid_news" USING btree ("news_post_id");
  CREATE UNIQUE INDEX "projects_blocks_grid_news_locales_locale_parent_id_unique" ON "projects_blocks_grid_news_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "projects_blocks_grid_row_order_idx" ON "projects_blocks_grid_row" USING btree ("_order");
  CREATE INDEX "projects_blocks_grid_row_parent_id_idx" ON "projects_blocks_grid_row" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_grid_row_path_idx" ON "projects_blocks_grid_row" USING btree ("_path");
  CREATE INDEX "projects_blocks_grid_row_header_image_header_image_asset_idx" ON "projects_blocks_grid_row" USING btree ("header_image_asset_id");
  CREATE INDEX "projects_blocks_grid_row_background_background_svg_patte_idx" ON "projects_blocks_grid_row" USING btree ("background_svg_pattern_id");
  CREATE INDEX "projects_blocks_grid_row_background_image_background_ima_idx" ON "projects_blocks_grid_row" USING btree ("background_image_asset_id");
  CREATE UNIQUE INDEX "projects_blocks_grid_row_locales_locale_parent_id_unique" ON "projects_blocks_grid_row_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "projects_blocks_region_map_order_idx" ON "projects_blocks_region_map" USING btree ("_order");
  CREATE INDEX "projects_blocks_region_map_parent_id_idx" ON "projects_blocks_region_map" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_region_map_path_idx" ON "projects_blocks_region_map" USING btree ("_path");
  CREATE UNIQUE INDEX "projects_blocks_region_map_locales_locale_parent_id_unique" ON "projects_blocks_region_map_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "projects_blocks_community_carousel_order_idx" ON "projects_blocks_community_carousel" USING btree ("_order");
  CREATE INDEX "projects_blocks_community_carousel_parent_id_idx" ON "projects_blocks_community_carousel" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_community_carousel_path_idx" ON "projects_blocks_community_carousel" USING btree ("_path");
  CREATE UNIQUE INDEX "projects_blocks_community_carousel_locales_locale_parent_id_" ON "projects_blocks_community_carousel_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "projects_blocks_atlas_embed_order_idx" ON "projects_blocks_atlas_embed" USING btree ("_order");
  CREATE INDEX "projects_blocks_atlas_embed_parent_id_idx" ON "projects_blocks_atlas_embed" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_atlas_embed_path_idx" ON "projects_blocks_atlas_embed" USING btree ("_path");
  CREATE INDEX "projects_blocks_cta1_links_order_idx" ON "projects_blocks_cta1_links" USING btree ("_order");
  CREATE INDEX "projects_blocks_cta1_links_parent_id_idx" ON "projects_blocks_cta1_links" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "projects_blocks_cta1_links_locales_locale_parent_id_unique" ON "projects_blocks_cta1_links_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "projects_blocks_cta1_order_idx" ON "projects_blocks_cta1" USING btree ("_order");
  CREATE INDEX "projects_blocks_cta1_parent_id_idx" ON "projects_blocks_cta1" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_cta1_path_idx" ON "projects_blocks_cta1" USING btree ("_path");
  CREATE INDEX "projects_blocks_cta1_background_background_svg_pattern_idx" ON "projects_blocks_cta1" USING btree ("background_svg_pattern_id");
  CREATE INDEX "projects_blocks_cta1_background_image_background_image_a_idx" ON "projects_blocks_cta1" USING btree ("background_image_asset_id");
  CREATE UNIQUE INDEX "projects_blocks_cta1_locales_locale_parent_id_unique" ON "projects_blocks_cta1_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "projects_blocks_submit_story_banner_order_idx" ON "projects_blocks_submit_story_banner" USING btree ("_order");
  CREATE INDEX "projects_blocks_submit_story_banner_parent_id_idx" ON "projects_blocks_submit_story_banner" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_submit_story_banner_path_idx" ON "projects_blocks_submit_story_banner" USING btree ("_path");
  CREATE INDEX "projects_blocks_submit_story_banner_illustration_illustr_idx" ON "projects_blocks_submit_story_banner" USING btree ("illustration_asset_id");
  CREATE UNIQUE INDEX "projects_blocks_submit_story_banner_locales_locale_parent_id" ON "projects_blocks_submit_story_banner_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "projects_blocks_form_newsletter_order_idx" ON "projects_blocks_form_newsletter" USING btree ("_order");
  CREATE INDEX "projects_blocks_form_newsletter_parent_id_idx" ON "projects_blocks_form_newsletter" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_form_newsletter_path_idx" ON "projects_blocks_form_newsletter" USING btree ("_path");
  CREATE UNIQUE INDEX "projects_blocks_form_newsletter_locales_locale_parent_id_uni" ON "projects_blocks_form_newsletter_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "projects_blocks_logo_cloud1_images_order_idx" ON "projects_blocks_logo_cloud1_images" USING btree ("_order");
  CREATE INDEX "projects_blocks_logo_cloud1_images_parent_id_idx" ON "projects_blocks_logo_cloud1_images" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_logo_cloud1_images_asset_idx" ON "projects_blocks_logo_cloud1_images" USING btree ("asset_id");
  CREATE UNIQUE INDEX "projects_blocks_logo_cloud1_images_locales_locale_parent_id_" ON "projects_blocks_logo_cloud1_images_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "projects_blocks_logo_cloud1_order_idx" ON "projects_blocks_logo_cloud1" USING btree ("_order");
  CREATE INDEX "projects_blocks_logo_cloud1_parent_id_idx" ON "projects_blocks_logo_cloud1" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_logo_cloud1_path_idx" ON "projects_blocks_logo_cloud1" USING btree ("_path");
  CREATE UNIQUE INDEX "projects_blocks_logo_cloud1_locales_locale_parent_id_unique" ON "projects_blocks_logo_cloud1_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "projects_blocks_carousel2_order_idx" ON "projects_blocks_carousel2" USING btree ("_order");
  CREATE INDEX "projects_blocks_carousel2_parent_id_idx" ON "projects_blocks_carousel2" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_carousel2_path_idx" ON "projects_blocks_carousel2" USING btree ("_path");
  CREATE UNIQUE INDEX "projects_blocks_carousel2_locales_locale_parent_id_unique" ON "projects_blocks_carousel2_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "projects_blocks_hero1_2_links_order_idx" ON "projects_blocks_hero1_2_links" USING btree ("_order");
  CREATE INDEX "projects_blocks_hero1_2_links_parent_id_idx" ON "projects_blocks_hero1_2_links" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_hero1_2_links_locale_idx" ON "projects_blocks_hero1_2_links" USING btree ("_locale");
  CREATE INDEX "projects_blocks_hero1_2_order_idx" ON "projects_blocks_hero1_2" USING btree ("_order");
  CREATE INDEX "projects_blocks_hero1_2_parent_id_idx" ON "projects_blocks_hero1_2" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_hero1_2_path_idx" ON "projects_blocks_hero1_2" USING btree ("_path");
  CREATE INDEX "projects_blocks_hero1_2_locale_idx" ON "projects_blocks_hero1_2" USING btree ("_locale");
  CREATE INDEX "projects_blocks_hero1_2_image_image_asset_idx" ON "projects_blocks_hero1_2" USING btree ("image_asset_id");
  CREATE INDEX "projects_blocks_hero1_2_background_background_svg_patter_idx" ON "projects_blocks_hero1_2" USING btree ("background_svg_pattern_id");
  CREATE INDEX "projects_blocks_hero1_2_background_image_background_imag_idx" ON "projects_blocks_hero1_2" USING btree ("background_image_asset_id");
  CREATE INDEX "projects_blocks_hero2_2_links_order_idx" ON "projects_blocks_hero2_2_links" USING btree ("_order");
  CREATE INDEX "projects_blocks_hero2_2_links_parent_id_idx" ON "projects_blocks_hero2_2_links" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_hero2_2_links_locale_idx" ON "projects_blocks_hero2_2_links" USING btree ("_locale");
  CREATE INDEX "projects_blocks_hero2_2_order_idx" ON "projects_blocks_hero2_2" USING btree ("_order");
  CREATE INDEX "projects_blocks_hero2_2_parent_id_idx" ON "projects_blocks_hero2_2" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_hero2_2_path_idx" ON "projects_blocks_hero2_2" USING btree ("_path");
  CREATE INDEX "projects_blocks_hero2_2_locale_idx" ON "projects_blocks_hero2_2" USING btree ("_locale");
  CREATE INDEX "projects_blocks_hero2_2_background_background_svg_patter_idx" ON "projects_blocks_hero2_2" USING btree ("background_svg_pattern_id");
  CREATE INDEX "projects_blocks_hero2_2_background_image_background_imag_idx" ON "projects_blocks_hero2_2" USING btree ("background_image_asset_id");
  CREATE INDEX "projects_blocks_section_header_2_order_idx" ON "projects_blocks_section_header_2" USING btree ("_order");
  CREATE INDEX "projects_blocks_section_header_2_parent_id_idx" ON "projects_blocks_section_header_2" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_section_header_2_path_idx" ON "projects_blocks_section_header_2" USING btree ("_path");
  CREATE INDEX "projects_blocks_section_header_2_locale_idx" ON "projects_blocks_section_header_2" USING btree ("_locale");
  CREATE INDEX "projects_blocks_split_content_2_order_idx" ON "projects_blocks_split_content_2" USING btree ("_order");
  CREATE INDEX "projects_blocks_split_content_2_parent_id_idx" ON "projects_blocks_split_content_2" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_split_content_2_path_idx" ON "projects_blocks_split_content_2" USING btree ("_path");
  CREATE INDEX "projects_blocks_split_content_2_locale_idx" ON "projects_blocks_split_content_2" USING btree ("_locale");
  CREATE INDEX "projects_blocks_split_image_2_order_idx" ON "projects_blocks_split_image_2" USING btree ("_order");
  CREATE INDEX "projects_blocks_split_image_2_parent_id_idx" ON "projects_blocks_split_image_2" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_split_image_2_path_idx" ON "projects_blocks_split_image_2" USING btree ("_path");
  CREATE INDEX "projects_blocks_split_image_2_locale_idx" ON "projects_blocks_split_image_2" USING btree ("_locale");
  CREATE INDEX "projects_blocks_split_image_2_image_image_asset_idx" ON "projects_blocks_split_image_2" USING btree ("image_asset_id");
  CREATE INDEX "projects_blocks_split_row_2_order_idx" ON "projects_blocks_split_row_2" USING btree ("_order");
  CREATE INDEX "projects_blocks_split_row_2_parent_id_idx" ON "projects_blocks_split_row_2" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_split_row_2_path_idx" ON "projects_blocks_split_row_2" USING btree ("_path");
  CREATE INDEX "projects_blocks_split_row_2_locale_idx" ON "projects_blocks_split_row_2" USING btree ("_locale");
  CREATE INDEX "projects_blocks_text_section_2_order_idx" ON "projects_blocks_text_section_2" USING btree ("_order");
  CREATE INDEX "projects_blocks_text_section_2_parent_id_idx" ON "projects_blocks_text_section_2" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_text_section_2_path_idx" ON "projects_blocks_text_section_2" USING btree ("_path");
  CREATE INDEX "projects_blocks_text_section_2_locale_idx" ON "projects_blocks_text_section_2" USING btree ("_locale");
  CREATE INDEX "projects_blocks_pictures_2_items_order_idx" ON "projects_blocks_pictures_2_items" USING btree ("_order");
  CREATE INDEX "projects_blocks_pictures_2_items_parent_id_idx" ON "projects_blocks_pictures_2_items" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_pictures_2_items_locale_idx" ON "projects_blocks_pictures_2_items" USING btree ("_locale");
  CREATE INDEX "projects_blocks_pictures_2_items_image_idx" ON "projects_blocks_pictures_2_items" USING btree ("image_id");
  CREATE INDEX "projects_blocks_pictures_2_order_idx" ON "projects_blocks_pictures_2" USING btree ("_order");
  CREATE INDEX "projects_blocks_pictures_2_parent_id_idx" ON "projects_blocks_pictures_2" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_pictures_2_path_idx" ON "projects_blocks_pictures_2" USING btree ("_path");
  CREATE INDEX "projects_blocks_pictures_2_locale_idx" ON "projects_blocks_pictures_2" USING btree ("_locale");
  CREATE INDEX "projects_blocks_carousel1_2_images_order_idx" ON "projects_blocks_carousel1_2_images" USING btree ("_order");
  CREATE INDEX "projects_blocks_carousel1_2_images_parent_id_idx" ON "projects_blocks_carousel1_2_images" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_carousel1_2_images_locale_idx" ON "projects_blocks_carousel1_2_images" USING btree ("_locale");
  CREATE INDEX "projects_blocks_carousel1_2_images_asset_idx" ON "projects_blocks_carousel1_2_images" USING btree ("asset_id");
  CREATE INDEX "projects_blocks_carousel1_2_order_idx" ON "projects_blocks_carousel1_2" USING btree ("_order");
  CREATE INDEX "projects_blocks_carousel1_2_parent_id_idx" ON "projects_blocks_carousel1_2" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_carousel1_2_path_idx" ON "projects_blocks_carousel1_2" USING btree ("_path");
  CREATE INDEX "projects_blocks_carousel1_2_locale_idx" ON "projects_blocks_carousel1_2" USING btree ("_locale");
  CREATE INDEX "projects_blocks_carousel1_2_background_background_svg_pa_idx" ON "projects_blocks_carousel1_2" USING btree ("background_svg_pattern_id");
  CREATE INDEX "projects_blocks_carousel1_2_background_image_background__idx" ON "projects_blocks_carousel1_2" USING btree ("background_image_asset_id");
  CREATE INDEX "projects_blocks_timeline_row_2_timelines_order_idx" ON "projects_blocks_timeline_row_2_timelines" USING btree ("_order");
  CREATE INDEX "projects_blocks_timeline_row_2_timelines_parent_id_idx" ON "projects_blocks_timeline_row_2_timelines" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_timeline_row_2_timelines_locale_idx" ON "projects_blocks_timeline_row_2_timelines" USING btree ("_locale");
  CREATE INDEX "projects_blocks_timeline_row_2_order_idx" ON "projects_blocks_timeline_row_2" USING btree ("_order");
  CREATE INDEX "projects_blocks_timeline_row_2_parent_id_idx" ON "projects_blocks_timeline_row_2" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_timeline_row_2_path_idx" ON "projects_blocks_timeline_row_2" USING btree ("_path");
  CREATE INDEX "projects_blocks_timeline_row_2_locale_idx" ON "projects_blocks_timeline_row_2" USING btree ("_locale");
  CREATE INDEX "projects_blocks_faqs_2_faqs_order_idx" ON "projects_blocks_faqs_2_faqs" USING btree ("_order");
  CREATE INDEX "projects_blocks_faqs_2_faqs_parent_id_idx" ON "projects_blocks_faqs_2_faqs" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_faqs_2_faqs_locale_idx" ON "projects_blocks_faqs_2_faqs" USING btree ("_locale");
  CREATE INDEX "projects_blocks_faqs_2_order_idx" ON "projects_blocks_faqs_2" USING btree ("_order");
  CREATE INDEX "projects_blocks_faqs_2_parent_id_idx" ON "projects_blocks_faqs_2" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_faqs_2_path_idx" ON "projects_blocks_faqs_2" USING btree ("_path");
  CREATE INDEX "projects_blocks_faqs_2_locale_idx" ON "projects_blocks_faqs_2" USING btree ("_locale");
  CREATE INDEX "projects_blocks_content_feed_2_kinds_order_idx" ON "projects_blocks_content_feed_2_kinds" USING btree ("order");
  CREATE INDEX "projects_blocks_content_feed_2_kinds_parent_idx" ON "projects_blocks_content_feed_2_kinds" USING btree ("parent_id");
  CREATE INDEX "projects_blocks_content_feed_2_kinds_locale_idx" ON "projects_blocks_content_feed_2_kinds" USING btree ("locale");
  CREATE INDEX "projects_blocks_content_feed_2_filters_regions_order_idx" ON "projects_blocks_content_feed_2_filters_regions" USING btree ("order");
  CREATE INDEX "projects_blocks_content_feed_2_filters_regions_parent_idx" ON "projects_blocks_content_feed_2_filters_regions" USING btree ("parent_id");
  CREATE INDEX "projects_blocks_content_feed_2_filters_regions_locale_idx" ON "projects_blocks_content_feed_2_filters_regions" USING btree ("locale");
  CREATE INDEX "projects_blocks_content_feed_2_order_idx" ON "projects_blocks_content_feed_2" USING btree ("_order");
  CREATE INDEX "projects_blocks_content_feed_2_parent_id_idx" ON "projects_blocks_content_feed_2" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_content_feed_2_path_idx" ON "projects_blocks_content_feed_2" USING btree ("_path");
  CREATE INDEX "projects_blocks_content_feed_2_locale_idx" ON "projects_blocks_content_feed_2" USING btree ("_locale");
  CREATE INDEX "projects_blocks_key_figures_2_items_order_idx" ON "projects_blocks_key_figures_2_items" USING btree ("_order");
  CREATE INDEX "projects_blocks_key_figures_2_items_parent_id_idx" ON "projects_blocks_key_figures_2_items" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_key_figures_2_items_locale_idx" ON "projects_blocks_key_figures_2_items" USING btree ("_locale");
  CREATE INDEX "projects_blocks_key_figures_2_order_idx" ON "projects_blocks_key_figures_2" USING btree ("_order");
  CREATE INDEX "projects_blocks_key_figures_2_parent_id_idx" ON "projects_blocks_key_figures_2" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_key_figures_2_path_idx" ON "projects_blocks_key_figures_2" USING btree ("_path");
  CREATE INDEX "projects_blocks_key_figures_2_locale_idx" ON "projects_blocks_key_figures_2" USING btree ("_locale");
  CREATE INDEX "projects_blocks_chart_2_annotations_order_idx" ON "projects_blocks_chart_2_annotations" USING btree ("_order");
  CREATE INDEX "projects_blocks_chart_2_annotations_parent_id_idx" ON "projects_blocks_chart_2_annotations" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_chart_2_annotations_locale_idx" ON "projects_blocks_chart_2_annotations" USING btree ("_locale");
  CREATE INDEX "projects_blocks_chart_2_order_idx" ON "projects_blocks_chart_2" USING btree ("_order");
  CREATE INDEX "projects_blocks_chart_2_parent_id_idx" ON "projects_blocks_chart_2" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_chart_2_path_idx" ON "projects_blocks_chart_2" USING btree ("_path");
  CREATE INDEX "projects_blocks_chart_2_locale_idx" ON "projects_blocks_chart_2" USING btree ("_locale");
  CREATE INDEX "projects_blocks_data_table_2_order_idx" ON "projects_blocks_data_table_2" USING btree ("_order");
  CREATE INDEX "projects_blocks_data_table_2_parent_id_idx" ON "projects_blocks_data_table_2" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_data_table_2_path_idx" ON "projects_blocks_data_table_2" USING btree ("_path");
  CREATE INDEX "projects_blocks_data_table_2_locale_idx" ON "projects_blocks_data_table_2" USING btree ("_locale");
  CREATE INDEX "projects_blocks_events_calendar_2_order_idx" ON "projects_blocks_events_calendar_2" USING btree ("_order");
  CREATE INDEX "projects_blocks_events_calendar_2_parent_id_idx" ON "projects_blocks_events_calendar_2" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_events_calendar_2_path_idx" ON "projects_blocks_events_calendar_2" USING btree ("_path");
  CREATE INDEX "projects_blocks_events_calendar_2_locale_idx" ON "projects_blocks_events_calendar_2" USING btree ("_locale");
  CREATE INDEX "projects_blocks_people_widget_2_order_idx" ON "projects_blocks_people_widget_2" USING btree ("_order");
  CREATE INDEX "projects_blocks_people_widget_2_parent_id_idx" ON "projects_blocks_people_widget_2" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_people_widget_2_path_idx" ON "projects_blocks_people_widget_2" USING btree ("_path");
  CREATE INDEX "projects_blocks_people_widget_2_locale_idx" ON "projects_blocks_people_widget_2" USING btree ("_locale");
  CREATE INDEX "projects_blocks_grid_card_2_order_idx" ON "projects_blocks_grid_card_2" USING btree ("_order");
  CREATE INDEX "projects_blocks_grid_card_2_parent_id_idx" ON "projects_blocks_grid_card_2" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_grid_card_2_path_idx" ON "projects_blocks_grid_card_2" USING btree ("_path");
  CREATE INDEX "projects_blocks_grid_card_2_locale_idx" ON "projects_blocks_grid_card_2" USING btree ("_locale");
  CREATE INDEX "projects_blocks_grid_card_2_image_image_asset_idx" ON "projects_blocks_grid_card_2" USING btree ("image_asset_id");
  CREATE INDEX "projects_blocks_grid_agenda_2_order_idx" ON "projects_blocks_grid_agenda_2" USING btree ("_order");
  CREATE INDEX "projects_blocks_grid_agenda_2_parent_id_idx" ON "projects_blocks_grid_agenda_2" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_grid_agenda_2_path_idx" ON "projects_blocks_grid_agenda_2" USING btree ("_path");
  CREATE INDEX "projects_blocks_grid_agenda_2_locale_idx" ON "projects_blocks_grid_agenda_2" USING btree ("_locale");
  CREATE INDEX "projects_blocks_grid_agenda_2_agenda_idx" ON "projects_blocks_grid_agenda_2" USING btree ("agenda_id");
  CREATE INDEX "projects_blocks_grid_news_2_order_idx" ON "projects_blocks_grid_news_2" USING btree ("_order");
  CREATE INDEX "projects_blocks_grid_news_2_parent_id_idx" ON "projects_blocks_grid_news_2" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_grid_news_2_path_idx" ON "projects_blocks_grid_news_2" USING btree ("_path");
  CREATE INDEX "projects_blocks_grid_news_2_locale_idx" ON "projects_blocks_grid_news_2" USING btree ("_locale");
  CREATE INDEX "projects_blocks_grid_news_2_news_post_idx" ON "projects_blocks_grid_news_2" USING btree ("news_post_id");
  CREATE INDEX "projects_blocks_grid_row_2_order_idx" ON "projects_blocks_grid_row_2" USING btree ("_order");
  CREATE INDEX "projects_blocks_grid_row_2_parent_id_idx" ON "projects_blocks_grid_row_2" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_grid_row_2_path_idx" ON "projects_blocks_grid_row_2" USING btree ("_path");
  CREATE INDEX "projects_blocks_grid_row_2_locale_idx" ON "projects_blocks_grid_row_2" USING btree ("_locale");
  CREATE INDEX "projects_blocks_grid_row_2_header_image_header_image_ass_idx" ON "projects_blocks_grid_row_2" USING btree ("header_image_asset_id");
  CREATE INDEX "projects_blocks_grid_row_2_background_background_svg_pat_idx" ON "projects_blocks_grid_row_2" USING btree ("background_svg_pattern_id");
  CREATE INDEX "projects_blocks_grid_row_2_background_image_background_i_idx" ON "projects_blocks_grid_row_2" USING btree ("background_image_asset_id");
  CREATE INDEX "projects_blocks_region_map_2_order_idx" ON "projects_blocks_region_map_2" USING btree ("_order");
  CREATE INDEX "projects_blocks_region_map_2_parent_id_idx" ON "projects_blocks_region_map_2" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_region_map_2_path_idx" ON "projects_blocks_region_map_2" USING btree ("_path");
  CREATE INDEX "projects_blocks_region_map_2_locale_idx" ON "projects_blocks_region_map_2" USING btree ("_locale");
  CREATE INDEX "projects_blocks_community_carousel_2_order_idx" ON "projects_blocks_community_carousel_2" USING btree ("_order");
  CREATE INDEX "projects_blocks_community_carousel_2_parent_id_idx" ON "projects_blocks_community_carousel_2" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_community_carousel_2_path_idx" ON "projects_blocks_community_carousel_2" USING btree ("_path");
  CREATE INDEX "projects_blocks_community_carousel_2_locale_idx" ON "projects_blocks_community_carousel_2" USING btree ("_locale");
  CREATE INDEX "projects_blocks_atlas_embed_2_order_idx" ON "projects_blocks_atlas_embed_2" USING btree ("_order");
  CREATE INDEX "projects_blocks_atlas_embed_2_parent_id_idx" ON "projects_blocks_atlas_embed_2" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_atlas_embed_2_path_idx" ON "projects_blocks_atlas_embed_2" USING btree ("_path");
  CREATE INDEX "projects_blocks_atlas_embed_2_locale_idx" ON "projects_blocks_atlas_embed_2" USING btree ("_locale");
  CREATE INDEX "projects_blocks_cta1_2_links_order_idx" ON "projects_blocks_cta1_2_links" USING btree ("_order");
  CREATE INDEX "projects_blocks_cta1_2_links_parent_id_idx" ON "projects_blocks_cta1_2_links" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_cta1_2_links_locale_idx" ON "projects_blocks_cta1_2_links" USING btree ("_locale");
  CREATE INDEX "projects_blocks_cta1_2_order_idx" ON "projects_blocks_cta1_2" USING btree ("_order");
  CREATE INDEX "projects_blocks_cta1_2_parent_id_idx" ON "projects_blocks_cta1_2" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_cta1_2_path_idx" ON "projects_blocks_cta1_2" USING btree ("_path");
  CREATE INDEX "projects_blocks_cta1_2_locale_idx" ON "projects_blocks_cta1_2" USING btree ("_locale");
  CREATE INDEX "projects_blocks_cta1_2_background_background_svg_pattern_idx" ON "projects_blocks_cta1_2" USING btree ("background_svg_pattern_id");
  CREATE INDEX "projects_blocks_cta1_2_background_image_background_image_idx" ON "projects_blocks_cta1_2" USING btree ("background_image_asset_id");
  CREATE INDEX "projects_blocks_submit_story_banner_2_order_idx" ON "projects_blocks_submit_story_banner_2" USING btree ("_order");
  CREATE INDEX "projects_blocks_submit_story_banner_2_parent_id_idx" ON "projects_blocks_submit_story_banner_2" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_submit_story_banner_2_path_idx" ON "projects_blocks_submit_story_banner_2" USING btree ("_path");
  CREATE INDEX "projects_blocks_submit_story_banner_2_locale_idx" ON "projects_blocks_submit_story_banner_2" USING btree ("_locale");
  CREATE INDEX "projects_blocks_submit_story_banner_2_illustration_illus_idx" ON "projects_blocks_submit_story_banner_2" USING btree ("illustration_asset_id");
  CREATE INDEX "projects_blocks_form_newsletter_2_order_idx" ON "projects_blocks_form_newsletter_2" USING btree ("_order");
  CREATE INDEX "projects_blocks_form_newsletter_2_parent_id_idx" ON "projects_blocks_form_newsletter_2" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_form_newsletter_2_path_idx" ON "projects_blocks_form_newsletter_2" USING btree ("_path");
  CREATE INDEX "projects_blocks_form_newsletter_2_locale_idx" ON "projects_blocks_form_newsletter_2" USING btree ("_locale");
  CREATE INDEX "projects_blocks_logo_cloud1_2_images_order_idx" ON "projects_blocks_logo_cloud1_2_images" USING btree ("_order");
  CREATE INDEX "projects_blocks_logo_cloud1_2_images_parent_id_idx" ON "projects_blocks_logo_cloud1_2_images" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_logo_cloud1_2_images_locale_idx" ON "projects_blocks_logo_cloud1_2_images" USING btree ("_locale");
  CREATE INDEX "projects_blocks_logo_cloud1_2_images_asset_idx" ON "projects_blocks_logo_cloud1_2_images" USING btree ("asset_id");
  CREATE INDEX "projects_blocks_logo_cloud1_2_order_idx" ON "projects_blocks_logo_cloud1_2" USING btree ("_order");
  CREATE INDEX "projects_blocks_logo_cloud1_2_parent_id_idx" ON "projects_blocks_logo_cloud1_2" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_logo_cloud1_2_path_idx" ON "projects_blocks_logo_cloud1_2" USING btree ("_path");
  CREATE INDEX "projects_blocks_logo_cloud1_2_locale_idx" ON "projects_blocks_logo_cloud1_2" USING btree ("_locale");
  CREATE INDEX "projects_blocks_carousel2_2_order_idx" ON "projects_blocks_carousel2_2" USING btree ("_order");
  CREATE INDEX "projects_blocks_carousel2_2_parent_id_idx" ON "projects_blocks_carousel2_2" USING btree ("_parent_id");
  CREATE INDEX "projects_blocks_carousel2_2_path_idx" ON "projects_blocks_carousel2_2" USING btree ("_path");
  CREATE INDEX "projects_blocks_carousel2_2_locale_idx" ON "projects_blocks_carousel2_2" USING btree ("_locale");
  CREATE INDEX "projects_regions_order_idx" ON "projects_regions" USING btree ("order");
  CREATE INDEX "projects_regions_parent_idx" ON "projects_regions" USING btree ("parent_id");
  CREATE INDEX "_projects_v_blocks_hero1_links_order_idx" ON "_projects_v_blocks_hero1_links" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_hero1_links_parent_id_idx" ON "_projects_v_blocks_hero1_links" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_projects_v_blocks_hero1_links_locales_locale_parent_id_uniq" ON "_projects_v_blocks_hero1_links_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_projects_v_blocks_hero1_order_idx" ON "_projects_v_blocks_hero1" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_hero1_parent_id_idx" ON "_projects_v_blocks_hero1" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_hero1_path_idx" ON "_projects_v_blocks_hero1" USING btree ("_path");
  CREATE INDEX "_projects_v_blocks_hero1_image_image_asset_idx" ON "_projects_v_blocks_hero1" USING btree ("image_asset_id");
  CREATE INDEX "_projects_v_blocks_hero1_background_background_svg_patte_idx" ON "_projects_v_blocks_hero1" USING btree ("background_svg_pattern_id");
  CREATE INDEX "_projects_v_blocks_hero1_background_image_background_ima_idx" ON "_projects_v_blocks_hero1" USING btree ("background_image_asset_id");
  CREATE UNIQUE INDEX "_projects_v_blocks_hero1_locales_locale_parent_id_unique" ON "_projects_v_blocks_hero1_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_projects_v_blocks_hero2_links_order_idx" ON "_projects_v_blocks_hero2_links" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_hero2_links_parent_id_idx" ON "_projects_v_blocks_hero2_links" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_projects_v_blocks_hero2_links_locales_locale_parent_id_uniq" ON "_projects_v_blocks_hero2_links_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_projects_v_blocks_hero2_order_idx" ON "_projects_v_blocks_hero2" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_hero2_parent_id_idx" ON "_projects_v_blocks_hero2" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_hero2_path_idx" ON "_projects_v_blocks_hero2" USING btree ("_path");
  CREATE INDEX "_projects_v_blocks_hero2_background_background_svg_patte_idx" ON "_projects_v_blocks_hero2" USING btree ("background_svg_pattern_id");
  CREATE INDEX "_projects_v_blocks_hero2_background_image_background_ima_idx" ON "_projects_v_blocks_hero2" USING btree ("background_image_asset_id");
  CREATE UNIQUE INDEX "_projects_v_blocks_hero2_locales_locale_parent_id_unique" ON "_projects_v_blocks_hero2_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_projects_v_blocks_section_header_order_idx" ON "_projects_v_blocks_section_header" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_section_header_parent_id_idx" ON "_projects_v_blocks_section_header" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_section_header_path_idx" ON "_projects_v_blocks_section_header" USING btree ("_path");
  CREATE UNIQUE INDEX "_projects_v_blocks_section_header_locales_locale_parent_id_u" ON "_projects_v_blocks_section_header_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_projects_v_blocks_split_content_order_idx" ON "_projects_v_blocks_split_content" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_split_content_parent_id_idx" ON "_projects_v_blocks_split_content" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_split_content_path_idx" ON "_projects_v_blocks_split_content" USING btree ("_path");
  CREATE UNIQUE INDEX "_projects_v_blocks_split_content_locales_locale_parent_id_un" ON "_projects_v_blocks_split_content_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_projects_v_blocks_split_image_order_idx" ON "_projects_v_blocks_split_image" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_split_image_parent_id_idx" ON "_projects_v_blocks_split_image" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_split_image_path_idx" ON "_projects_v_blocks_split_image" USING btree ("_path");
  CREATE INDEX "_projects_v_blocks_split_image_image_image_asset_idx" ON "_projects_v_blocks_split_image" USING btree ("image_asset_id");
  CREATE UNIQUE INDEX "_projects_v_blocks_split_image_locales_locale_parent_id_uniq" ON "_projects_v_blocks_split_image_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_projects_v_blocks_split_row_order_idx" ON "_projects_v_blocks_split_row" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_split_row_parent_id_idx" ON "_projects_v_blocks_split_row" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_split_row_path_idx" ON "_projects_v_blocks_split_row" USING btree ("_path");
  CREATE INDEX "_projects_v_blocks_text_section_order_idx" ON "_projects_v_blocks_text_section" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_text_section_parent_id_idx" ON "_projects_v_blocks_text_section" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_text_section_path_idx" ON "_projects_v_blocks_text_section" USING btree ("_path");
  CREATE UNIQUE INDEX "_projects_v_blocks_text_section_locales_locale_parent_id_uni" ON "_projects_v_blocks_text_section_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_projects_v_blocks_pictures_items_order_idx" ON "_projects_v_blocks_pictures_items" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_pictures_items_parent_id_idx" ON "_projects_v_blocks_pictures_items" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_pictures_items_image_idx" ON "_projects_v_blocks_pictures_items" USING btree ("image_id");
  CREATE UNIQUE INDEX "_projects_v_blocks_pictures_items_locales_locale_parent_id_u" ON "_projects_v_blocks_pictures_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_projects_v_blocks_pictures_order_idx" ON "_projects_v_blocks_pictures" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_pictures_parent_id_idx" ON "_projects_v_blocks_pictures" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_pictures_path_idx" ON "_projects_v_blocks_pictures" USING btree ("_path");
  CREATE UNIQUE INDEX "_projects_v_blocks_pictures_locales_locale_parent_id_unique" ON "_projects_v_blocks_pictures_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_projects_v_blocks_carousel1_images_order_idx" ON "_projects_v_blocks_carousel1_images" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_carousel1_images_parent_id_idx" ON "_projects_v_blocks_carousel1_images" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_carousel1_images_asset_idx" ON "_projects_v_blocks_carousel1_images" USING btree ("asset_id");
  CREATE UNIQUE INDEX "_projects_v_blocks_carousel1_images_locales_locale_parent_id" ON "_projects_v_blocks_carousel1_images_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_projects_v_blocks_carousel1_order_idx" ON "_projects_v_blocks_carousel1" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_carousel1_parent_id_idx" ON "_projects_v_blocks_carousel1" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_carousel1_path_idx" ON "_projects_v_blocks_carousel1" USING btree ("_path");
  CREATE INDEX "_projects_v_blocks_carousel1_background_background_svg_p_idx" ON "_projects_v_blocks_carousel1" USING btree ("background_svg_pattern_id");
  CREATE INDEX "_projects_v_blocks_carousel1_background_image_background_idx" ON "_projects_v_blocks_carousel1" USING btree ("background_image_asset_id");
  CREATE UNIQUE INDEX "_projects_v_blocks_carousel1_locales_locale_parent_id_unique" ON "_projects_v_blocks_carousel1_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_projects_v_blocks_timeline_row_timelines_order_idx" ON "_projects_v_blocks_timeline_row_timelines" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_timeline_row_timelines_parent_id_idx" ON "_projects_v_blocks_timeline_row_timelines" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_projects_v_blocks_timeline_row_timelines_locales_locale_par" ON "_projects_v_blocks_timeline_row_timelines_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_projects_v_blocks_timeline_row_order_idx" ON "_projects_v_blocks_timeline_row" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_timeline_row_parent_id_idx" ON "_projects_v_blocks_timeline_row" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_timeline_row_path_idx" ON "_projects_v_blocks_timeline_row" USING btree ("_path");
  CREATE INDEX "_projects_v_blocks_faqs_faqs_order_idx" ON "_projects_v_blocks_faqs_faqs" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_faqs_faqs_parent_id_idx" ON "_projects_v_blocks_faqs_faqs" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_projects_v_blocks_faqs_faqs_locales_locale_parent_id_unique" ON "_projects_v_blocks_faqs_faqs_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_projects_v_blocks_faqs_order_idx" ON "_projects_v_blocks_faqs" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_faqs_parent_id_idx" ON "_projects_v_blocks_faqs" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_faqs_path_idx" ON "_projects_v_blocks_faqs" USING btree ("_path");
  CREATE INDEX "_projects_v_blocks_content_feed_kinds_order_idx" ON "_projects_v_blocks_content_feed_kinds" USING btree ("order");
  CREATE INDEX "_projects_v_blocks_content_feed_kinds_parent_idx" ON "_projects_v_blocks_content_feed_kinds" USING btree ("parent_id");
  CREATE INDEX "_projects_v_blocks_content_feed_filters_regions_order_idx" ON "_projects_v_blocks_content_feed_filters_regions" USING btree ("order");
  CREATE INDEX "_projects_v_blocks_content_feed_filters_regions_parent_idx" ON "_projects_v_blocks_content_feed_filters_regions" USING btree ("parent_id");
  CREATE INDEX "_projects_v_blocks_content_feed_order_idx" ON "_projects_v_blocks_content_feed" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_content_feed_parent_id_idx" ON "_projects_v_blocks_content_feed" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_content_feed_path_idx" ON "_projects_v_blocks_content_feed" USING btree ("_path");
  CREATE UNIQUE INDEX "_projects_v_blocks_content_feed_locales_locale_parent_id_uni" ON "_projects_v_blocks_content_feed_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_projects_v_blocks_key_figures_items_order_idx" ON "_projects_v_blocks_key_figures_items" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_key_figures_items_parent_id_idx" ON "_projects_v_blocks_key_figures_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_projects_v_blocks_key_figures_items_locales_locale_parent_i" ON "_projects_v_blocks_key_figures_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_projects_v_blocks_key_figures_order_idx" ON "_projects_v_blocks_key_figures" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_key_figures_parent_id_idx" ON "_projects_v_blocks_key_figures" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_key_figures_path_idx" ON "_projects_v_blocks_key_figures" USING btree ("_path");
  CREATE UNIQUE INDEX "_projects_v_blocks_key_figures_locales_locale_parent_id_uniq" ON "_projects_v_blocks_key_figures_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_projects_v_blocks_chart_annotations_order_idx" ON "_projects_v_blocks_chart_annotations" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_chart_annotations_parent_id_idx" ON "_projects_v_blocks_chart_annotations" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_chart_order_idx" ON "_projects_v_blocks_chart" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_chart_parent_id_idx" ON "_projects_v_blocks_chart" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_chart_path_idx" ON "_projects_v_blocks_chart" USING btree ("_path");
  CREATE UNIQUE INDEX "_projects_v_blocks_chart_locales_locale_parent_id_unique" ON "_projects_v_blocks_chart_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_projects_v_blocks_data_table_order_idx" ON "_projects_v_blocks_data_table" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_data_table_parent_id_idx" ON "_projects_v_blocks_data_table" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_data_table_path_idx" ON "_projects_v_blocks_data_table" USING btree ("_path");
  CREATE UNIQUE INDEX "_projects_v_blocks_data_table_locales_locale_parent_id_uniqu" ON "_projects_v_blocks_data_table_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_projects_v_blocks_events_calendar_order_idx" ON "_projects_v_blocks_events_calendar" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_events_calendar_parent_id_idx" ON "_projects_v_blocks_events_calendar" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_events_calendar_path_idx" ON "_projects_v_blocks_events_calendar" USING btree ("_path");
  CREATE UNIQUE INDEX "_projects_v_blocks_events_calendar_locales_locale_parent_id_" ON "_projects_v_blocks_events_calendar_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_projects_v_blocks_people_widget_order_idx" ON "_projects_v_blocks_people_widget" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_people_widget_parent_id_idx" ON "_projects_v_blocks_people_widget" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_people_widget_path_idx" ON "_projects_v_blocks_people_widget" USING btree ("_path");
  CREATE UNIQUE INDEX "_projects_v_blocks_people_widget_locales_locale_parent_id_un" ON "_projects_v_blocks_people_widget_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_projects_v_blocks_grid_card_order_idx" ON "_projects_v_blocks_grid_card" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_grid_card_parent_id_idx" ON "_projects_v_blocks_grid_card" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_grid_card_path_idx" ON "_projects_v_blocks_grid_card" USING btree ("_path");
  CREATE INDEX "_projects_v_blocks_grid_card_image_image_asset_idx" ON "_projects_v_blocks_grid_card" USING btree ("image_asset_id");
  CREATE UNIQUE INDEX "_projects_v_blocks_grid_card_locales_locale_parent_id_unique" ON "_projects_v_blocks_grid_card_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_projects_v_blocks_grid_agenda_order_idx" ON "_projects_v_blocks_grid_agenda" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_grid_agenda_parent_id_idx" ON "_projects_v_blocks_grid_agenda" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_grid_agenda_path_idx" ON "_projects_v_blocks_grid_agenda" USING btree ("_path");
  CREATE INDEX "_projects_v_blocks_grid_agenda_agenda_idx" ON "_projects_v_blocks_grid_agenda" USING btree ("agenda_id");
  CREATE INDEX "_projects_v_blocks_grid_news_order_idx" ON "_projects_v_blocks_grid_news" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_grid_news_parent_id_idx" ON "_projects_v_blocks_grid_news" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_grid_news_path_idx" ON "_projects_v_blocks_grid_news" USING btree ("_path");
  CREATE INDEX "_projects_v_blocks_grid_news_news_post_idx" ON "_projects_v_blocks_grid_news" USING btree ("news_post_id");
  CREATE UNIQUE INDEX "_projects_v_blocks_grid_news_locales_locale_parent_id_unique" ON "_projects_v_blocks_grid_news_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_projects_v_blocks_grid_row_order_idx" ON "_projects_v_blocks_grid_row" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_grid_row_parent_id_idx" ON "_projects_v_blocks_grid_row" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_grid_row_path_idx" ON "_projects_v_blocks_grid_row" USING btree ("_path");
  CREATE INDEX "_projects_v_blocks_grid_row_header_image_header_image_as_idx" ON "_projects_v_blocks_grid_row" USING btree ("header_image_asset_id");
  CREATE INDEX "_projects_v_blocks_grid_row_background_background_svg_pa_idx" ON "_projects_v_blocks_grid_row" USING btree ("background_svg_pattern_id");
  CREATE INDEX "_projects_v_blocks_grid_row_background_image_background__idx" ON "_projects_v_blocks_grid_row" USING btree ("background_image_asset_id");
  CREATE UNIQUE INDEX "_projects_v_blocks_grid_row_locales_locale_parent_id_unique" ON "_projects_v_blocks_grid_row_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_projects_v_blocks_region_map_order_idx" ON "_projects_v_blocks_region_map" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_region_map_parent_id_idx" ON "_projects_v_blocks_region_map" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_region_map_path_idx" ON "_projects_v_blocks_region_map" USING btree ("_path");
  CREATE UNIQUE INDEX "_projects_v_blocks_region_map_locales_locale_parent_id_uniqu" ON "_projects_v_blocks_region_map_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_projects_v_blocks_community_carousel_order_idx" ON "_projects_v_blocks_community_carousel" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_community_carousel_parent_id_idx" ON "_projects_v_blocks_community_carousel" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_community_carousel_path_idx" ON "_projects_v_blocks_community_carousel" USING btree ("_path");
  CREATE UNIQUE INDEX "_projects_v_blocks_community_carousel_locales_locale_parent_" ON "_projects_v_blocks_community_carousel_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_projects_v_blocks_atlas_embed_order_idx" ON "_projects_v_blocks_atlas_embed" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_atlas_embed_parent_id_idx" ON "_projects_v_blocks_atlas_embed" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_atlas_embed_path_idx" ON "_projects_v_blocks_atlas_embed" USING btree ("_path");
  CREATE INDEX "_projects_v_blocks_cta1_links_order_idx" ON "_projects_v_blocks_cta1_links" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_cta1_links_parent_id_idx" ON "_projects_v_blocks_cta1_links" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_projects_v_blocks_cta1_links_locales_locale_parent_id_uniqu" ON "_projects_v_blocks_cta1_links_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_projects_v_blocks_cta1_order_idx" ON "_projects_v_blocks_cta1" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_cta1_parent_id_idx" ON "_projects_v_blocks_cta1" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_cta1_path_idx" ON "_projects_v_blocks_cta1" USING btree ("_path");
  CREATE INDEX "_projects_v_blocks_cta1_background_background_svg_patter_idx" ON "_projects_v_blocks_cta1" USING btree ("background_svg_pattern_id");
  CREATE INDEX "_projects_v_blocks_cta1_background_image_background_imag_idx" ON "_projects_v_blocks_cta1" USING btree ("background_image_asset_id");
  CREATE UNIQUE INDEX "_projects_v_blocks_cta1_locales_locale_parent_id_unique" ON "_projects_v_blocks_cta1_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_projects_v_blocks_submit_story_banner_order_idx" ON "_projects_v_blocks_submit_story_banner" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_submit_story_banner_parent_id_idx" ON "_projects_v_blocks_submit_story_banner" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_submit_story_banner_path_idx" ON "_projects_v_blocks_submit_story_banner" USING btree ("_path");
  CREATE INDEX "_projects_v_blocks_submit_story_banner_illustration_illu_idx" ON "_projects_v_blocks_submit_story_banner" USING btree ("illustration_asset_id");
  CREATE UNIQUE INDEX "_projects_v_blocks_submit_story_banner_locales_locale_parent" ON "_projects_v_blocks_submit_story_banner_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_projects_v_blocks_form_newsletter_order_idx" ON "_projects_v_blocks_form_newsletter" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_form_newsletter_parent_id_idx" ON "_projects_v_blocks_form_newsletter" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_form_newsletter_path_idx" ON "_projects_v_blocks_form_newsletter" USING btree ("_path");
  CREATE UNIQUE INDEX "_projects_v_blocks_form_newsletter_locales_locale_parent_id_" ON "_projects_v_blocks_form_newsletter_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_projects_v_blocks_logo_cloud1_images_order_idx" ON "_projects_v_blocks_logo_cloud1_images" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_logo_cloud1_images_parent_id_idx" ON "_projects_v_blocks_logo_cloud1_images" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_logo_cloud1_images_asset_idx" ON "_projects_v_blocks_logo_cloud1_images" USING btree ("asset_id");
  CREATE UNIQUE INDEX "_projects_v_blocks_logo_cloud1_images_locales_locale_parent_" ON "_projects_v_blocks_logo_cloud1_images_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_projects_v_blocks_logo_cloud1_order_idx" ON "_projects_v_blocks_logo_cloud1" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_logo_cloud1_parent_id_idx" ON "_projects_v_blocks_logo_cloud1" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_logo_cloud1_path_idx" ON "_projects_v_blocks_logo_cloud1" USING btree ("_path");
  CREATE UNIQUE INDEX "_projects_v_blocks_logo_cloud1_locales_locale_parent_id_uniq" ON "_projects_v_blocks_logo_cloud1_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_projects_v_blocks_carousel2_order_idx" ON "_projects_v_blocks_carousel2" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_carousel2_parent_id_idx" ON "_projects_v_blocks_carousel2" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_carousel2_path_idx" ON "_projects_v_blocks_carousel2" USING btree ("_path");
  CREATE UNIQUE INDEX "_projects_v_blocks_carousel2_locales_locale_parent_id_unique" ON "_projects_v_blocks_carousel2_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_projects_v_blocks_hero1_2_links_order_idx" ON "_projects_v_blocks_hero1_2_links" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_hero1_2_links_parent_id_idx" ON "_projects_v_blocks_hero1_2_links" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_hero1_2_links_locale_idx" ON "_projects_v_blocks_hero1_2_links" USING btree ("_locale");
  CREATE INDEX "_projects_v_blocks_hero1_2_order_idx" ON "_projects_v_blocks_hero1_2" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_hero1_2_parent_id_idx" ON "_projects_v_blocks_hero1_2" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_hero1_2_path_idx" ON "_projects_v_blocks_hero1_2" USING btree ("_path");
  CREATE INDEX "_projects_v_blocks_hero1_2_locale_idx" ON "_projects_v_blocks_hero1_2" USING btree ("_locale");
  CREATE INDEX "_projects_v_blocks_hero1_2_image_image_asset_idx" ON "_projects_v_blocks_hero1_2" USING btree ("image_asset_id");
  CREATE INDEX "_projects_v_blocks_hero1_2_background_background_svg_pat_idx" ON "_projects_v_blocks_hero1_2" USING btree ("background_svg_pattern_id");
  CREATE INDEX "_projects_v_blocks_hero1_2_background_image_background_i_idx" ON "_projects_v_blocks_hero1_2" USING btree ("background_image_asset_id");
  CREATE INDEX "_projects_v_blocks_hero2_2_links_order_idx" ON "_projects_v_blocks_hero2_2_links" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_hero2_2_links_parent_id_idx" ON "_projects_v_blocks_hero2_2_links" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_hero2_2_links_locale_idx" ON "_projects_v_blocks_hero2_2_links" USING btree ("_locale");
  CREATE INDEX "_projects_v_blocks_hero2_2_order_idx" ON "_projects_v_blocks_hero2_2" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_hero2_2_parent_id_idx" ON "_projects_v_blocks_hero2_2" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_hero2_2_path_idx" ON "_projects_v_blocks_hero2_2" USING btree ("_path");
  CREATE INDEX "_projects_v_blocks_hero2_2_locale_idx" ON "_projects_v_blocks_hero2_2" USING btree ("_locale");
  CREATE INDEX "_projects_v_blocks_hero2_2_background_background_svg_pat_idx" ON "_projects_v_blocks_hero2_2" USING btree ("background_svg_pattern_id");
  CREATE INDEX "_projects_v_blocks_hero2_2_background_image_background_i_idx" ON "_projects_v_blocks_hero2_2" USING btree ("background_image_asset_id");
  CREATE INDEX "_projects_v_blocks_section_header_2_order_idx" ON "_projects_v_blocks_section_header_2" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_section_header_2_parent_id_idx" ON "_projects_v_blocks_section_header_2" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_section_header_2_path_idx" ON "_projects_v_blocks_section_header_2" USING btree ("_path");
  CREATE INDEX "_projects_v_blocks_section_header_2_locale_idx" ON "_projects_v_blocks_section_header_2" USING btree ("_locale");
  CREATE INDEX "_projects_v_blocks_split_content_2_order_idx" ON "_projects_v_blocks_split_content_2" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_split_content_2_parent_id_idx" ON "_projects_v_blocks_split_content_2" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_split_content_2_path_idx" ON "_projects_v_blocks_split_content_2" USING btree ("_path");
  CREATE INDEX "_projects_v_blocks_split_content_2_locale_idx" ON "_projects_v_blocks_split_content_2" USING btree ("_locale");
  CREATE INDEX "_projects_v_blocks_split_image_2_order_idx" ON "_projects_v_blocks_split_image_2" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_split_image_2_parent_id_idx" ON "_projects_v_blocks_split_image_2" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_split_image_2_path_idx" ON "_projects_v_blocks_split_image_2" USING btree ("_path");
  CREATE INDEX "_projects_v_blocks_split_image_2_locale_idx" ON "_projects_v_blocks_split_image_2" USING btree ("_locale");
  CREATE INDEX "_projects_v_blocks_split_image_2_image_image_asset_idx" ON "_projects_v_blocks_split_image_2" USING btree ("image_asset_id");
  CREATE INDEX "_projects_v_blocks_split_row_2_order_idx" ON "_projects_v_blocks_split_row_2" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_split_row_2_parent_id_idx" ON "_projects_v_blocks_split_row_2" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_split_row_2_path_idx" ON "_projects_v_blocks_split_row_2" USING btree ("_path");
  CREATE INDEX "_projects_v_blocks_split_row_2_locale_idx" ON "_projects_v_blocks_split_row_2" USING btree ("_locale");
  CREATE INDEX "_projects_v_blocks_text_section_2_order_idx" ON "_projects_v_blocks_text_section_2" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_text_section_2_parent_id_idx" ON "_projects_v_blocks_text_section_2" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_text_section_2_path_idx" ON "_projects_v_blocks_text_section_2" USING btree ("_path");
  CREATE INDEX "_projects_v_blocks_text_section_2_locale_idx" ON "_projects_v_blocks_text_section_2" USING btree ("_locale");
  CREATE INDEX "_projects_v_blocks_pictures_2_items_order_idx" ON "_projects_v_blocks_pictures_2_items" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_pictures_2_items_parent_id_idx" ON "_projects_v_blocks_pictures_2_items" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_pictures_2_items_locale_idx" ON "_projects_v_blocks_pictures_2_items" USING btree ("_locale");
  CREATE INDEX "_projects_v_blocks_pictures_2_items_image_idx" ON "_projects_v_blocks_pictures_2_items" USING btree ("image_id");
  CREATE INDEX "_projects_v_blocks_pictures_2_order_idx" ON "_projects_v_blocks_pictures_2" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_pictures_2_parent_id_idx" ON "_projects_v_blocks_pictures_2" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_pictures_2_path_idx" ON "_projects_v_blocks_pictures_2" USING btree ("_path");
  CREATE INDEX "_projects_v_blocks_pictures_2_locale_idx" ON "_projects_v_blocks_pictures_2" USING btree ("_locale");
  CREATE INDEX "_projects_v_blocks_carousel1_2_images_order_idx" ON "_projects_v_blocks_carousel1_2_images" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_carousel1_2_images_parent_id_idx" ON "_projects_v_blocks_carousel1_2_images" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_carousel1_2_images_locale_idx" ON "_projects_v_blocks_carousel1_2_images" USING btree ("_locale");
  CREATE INDEX "_projects_v_blocks_carousel1_2_images_asset_idx" ON "_projects_v_blocks_carousel1_2_images" USING btree ("asset_id");
  CREATE INDEX "_projects_v_blocks_carousel1_2_order_idx" ON "_projects_v_blocks_carousel1_2" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_carousel1_2_parent_id_idx" ON "_projects_v_blocks_carousel1_2" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_carousel1_2_path_idx" ON "_projects_v_blocks_carousel1_2" USING btree ("_path");
  CREATE INDEX "_projects_v_blocks_carousel1_2_locale_idx" ON "_projects_v_blocks_carousel1_2" USING btree ("_locale");
  CREATE INDEX "_projects_v_blocks_carousel1_2_background_background_svg_idx" ON "_projects_v_blocks_carousel1_2" USING btree ("background_svg_pattern_id");
  CREATE INDEX "_projects_v_blocks_carousel1_2_background_image_backgrou_idx" ON "_projects_v_blocks_carousel1_2" USING btree ("background_image_asset_id");
  CREATE INDEX "_projects_v_blocks_timeline_row_2_timelines_order_idx" ON "_projects_v_blocks_timeline_row_2_timelines" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_timeline_row_2_timelines_parent_id_idx" ON "_projects_v_blocks_timeline_row_2_timelines" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_timeline_row_2_timelines_locale_idx" ON "_projects_v_blocks_timeline_row_2_timelines" USING btree ("_locale");
  CREATE INDEX "_projects_v_blocks_timeline_row_2_order_idx" ON "_projects_v_blocks_timeline_row_2" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_timeline_row_2_parent_id_idx" ON "_projects_v_blocks_timeline_row_2" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_timeline_row_2_path_idx" ON "_projects_v_blocks_timeline_row_2" USING btree ("_path");
  CREATE INDEX "_projects_v_blocks_timeline_row_2_locale_idx" ON "_projects_v_blocks_timeline_row_2" USING btree ("_locale");
  CREATE INDEX "_projects_v_blocks_faqs_2_faqs_order_idx" ON "_projects_v_blocks_faqs_2_faqs" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_faqs_2_faqs_parent_id_idx" ON "_projects_v_blocks_faqs_2_faqs" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_faqs_2_faqs_locale_idx" ON "_projects_v_blocks_faqs_2_faqs" USING btree ("_locale");
  CREATE INDEX "_projects_v_blocks_faqs_2_order_idx" ON "_projects_v_blocks_faqs_2" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_faqs_2_parent_id_idx" ON "_projects_v_blocks_faqs_2" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_faqs_2_path_idx" ON "_projects_v_blocks_faqs_2" USING btree ("_path");
  CREATE INDEX "_projects_v_blocks_faqs_2_locale_idx" ON "_projects_v_blocks_faqs_2" USING btree ("_locale");
  CREATE INDEX "_projects_v_blocks_content_feed_2_kinds_order_idx" ON "_projects_v_blocks_content_feed_2_kinds" USING btree ("order");
  CREATE INDEX "_projects_v_blocks_content_feed_2_kinds_parent_idx" ON "_projects_v_blocks_content_feed_2_kinds" USING btree ("parent_id");
  CREATE INDEX "_projects_v_blocks_content_feed_2_kinds_locale_idx" ON "_projects_v_blocks_content_feed_2_kinds" USING btree ("locale");
  CREATE INDEX "_projects_v_blocks_content_feed_2_filters_regions_order_idx" ON "_projects_v_blocks_content_feed_2_filters_regions" USING btree ("order");
  CREATE INDEX "_projects_v_blocks_content_feed_2_filters_regions_parent_idx" ON "_projects_v_blocks_content_feed_2_filters_regions" USING btree ("parent_id");
  CREATE INDEX "_projects_v_blocks_content_feed_2_filters_regions_locale_idx" ON "_projects_v_blocks_content_feed_2_filters_regions" USING btree ("locale");
  CREATE INDEX "_projects_v_blocks_content_feed_2_order_idx" ON "_projects_v_blocks_content_feed_2" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_content_feed_2_parent_id_idx" ON "_projects_v_blocks_content_feed_2" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_content_feed_2_path_idx" ON "_projects_v_blocks_content_feed_2" USING btree ("_path");
  CREATE INDEX "_projects_v_blocks_content_feed_2_locale_idx" ON "_projects_v_blocks_content_feed_2" USING btree ("_locale");
  CREATE INDEX "_projects_v_blocks_key_figures_2_items_order_idx" ON "_projects_v_blocks_key_figures_2_items" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_key_figures_2_items_parent_id_idx" ON "_projects_v_blocks_key_figures_2_items" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_key_figures_2_items_locale_idx" ON "_projects_v_blocks_key_figures_2_items" USING btree ("_locale");
  CREATE INDEX "_projects_v_blocks_key_figures_2_order_idx" ON "_projects_v_blocks_key_figures_2" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_key_figures_2_parent_id_idx" ON "_projects_v_blocks_key_figures_2" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_key_figures_2_path_idx" ON "_projects_v_blocks_key_figures_2" USING btree ("_path");
  CREATE INDEX "_projects_v_blocks_key_figures_2_locale_idx" ON "_projects_v_blocks_key_figures_2" USING btree ("_locale");
  CREATE INDEX "_projects_v_blocks_chart_2_annotations_order_idx" ON "_projects_v_blocks_chart_2_annotations" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_chart_2_annotations_parent_id_idx" ON "_projects_v_blocks_chart_2_annotations" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_chart_2_annotations_locale_idx" ON "_projects_v_blocks_chart_2_annotations" USING btree ("_locale");
  CREATE INDEX "_projects_v_blocks_chart_2_order_idx" ON "_projects_v_blocks_chart_2" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_chart_2_parent_id_idx" ON "_projects_v_blocks_chart_2" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_chart_2_path_idx" ON "_projects_v_blocks_chart_2" USING btree ("_path");
  CREATE INDEX "_projects_v_blocks_chart_2_locale_idx" ON "_projects_v_blocks_chart_2" USING btree ("_locale");
  CREATE INDEX "_projects_v_blocks_data_table_2_order_idx" ON "_projects_v_blocks_data_table_2" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_data_table_2_parent_id_idx" ON "_projects_v_blocks_data_table_2" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_data_table_2_path_idx" ON "_projects_v_blocks_data_table_2" USING btree ("_path");
  CREATE INDEX "_projects_v_blocks_data_table_2_locale_idx" ON "_projects_v_blocks_data_table_2" USING btree ("_locale");
  CREATE INDEX "_projects_v_blocks_events_calendar_2_order_idx" ON "_projects_v_blocks_events_calendar_2" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_events_calendar_2_parent_id_idx" ON "_projects_v_blocks_events_calendar_2" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_events_calendar_2_path_idx" ON "_projects_v_blocks_events_calendar_2" USING btree ("_path");
  CREATE INDEX "_projects_v_blocks_events_calendar_2_locale_idx" ON "_projects_v_blocks_events_calendar_2" USING btree ("_locale");
  CREATE INDEX "_projects_v_blocks_people_widget_2_order_idx" ON "_projects_v_blocks_people_widget_2" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_people_widget_2_parent_id_idx" ON "_projects_v_blocks_people_widget_2" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_people_widget_2_path_idx" ON "_projects_v_blocks_people_widget_2" USING btree ("_path");
  CREATE INDEX "_projects_v_blocks_people_widget_2_locale_idx" ON "_projects_v_blocks_people_widget_2" USING btree ("_locale");
  CREATE INDEX "_projects_v_blocks_grid_card_2_order_idx" ON "_projects_v_blocks_grid_card_2" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_grid_card_2_parent_id_idx" ON "_projects_v_blocks_grid_card_2" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_grid_card_2_path_idx" ON "_projects_v_blocks_grid_card_2" USING btree ("_path");
  CREATE INDEX "_projects_v_blocks_grid_card_2_locale_idx" ON "_projects_v_blocks_grid_card_2" USING btree ("_locale");
  CREATE INDEX "_projects_v_blocks_grid_card_2_image_image_asset_idx" ON "_projects_v_blocks_grid_card_2" USING btree ("image_asset_id");
  CREATE INDEX "_projects_v_blocks_grid_agenda_2_order_idx" ON "_projects_v_blocks_grid_agenda_2" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_grid_agenda_2_parent_id_idx" ON "_projects_v_blocks_grid_agenda_2" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_grid_agenda_2_path_idx" ON "_projects_v_blocks_grid_agenda_2" USING btree ("_path");
  CREATE INDEX "_projects_v_blocks_grid_agenda_2_locale_idx" ON "_projects_v_blocks_grid_agenda_2" USING btree ("_locale");
  CREATE INDEX "_projects_v_blocks_grid_agenda_2_agenda_idx" ON "_projects_v_blocks_grid_agenda_2" USING btree ("agenda_id");
  CREATE INDEX "_projects_v_blocks_grid_news_2_order_idx" ON "_projects_v_blocks_grid_news_2" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_grid_news_2_parent_id_idx" ON "_projects_v_blocks_grid_news_2" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_grid_news_2_path_idx" ON "_projects_v_blocks_grid_news_2" USING btree ("_path");
  CREATE INDEX "_projects_v_blocks_grid_news_2_locale_idx" ON "_projects_v_blocks_grid_news_2" USING btree ("_locale");
  CREATE INDEX "_projects_v_blocks_grid_news_2_news_post_idx" ON "_projects_v_blocks_grid_news_2" USING btree ("news_post_id");
  CREATE INDEX "_projects_v_blocks_grid_row_2_order_idx" ON "_projects_v_blocks_grid_row_2" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_grid_row_2_parent_id_idx" ON "_projects_v_blocks_grid_row_2" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_grid_row_2_path_idx" ON "_projects_v_blocks_grid_row_2" USING btree ("_path");
  CREATE INDEX "_projects_v_blocks_grid_row_2_locale_idx" ON "_projects_v_blocks_grid_row_2" USING btree ("_locale");
  CREATE INDEX "_projects_v_blocks_grid_row_2_header_image_header_image__idx" ON "_projects_v_blocks_grid_row_2" USING btree ("header_image_asset_id");
  CREATE INDEX "_projects_v_blocks_grid_row_2_background_background_svg__idx" ON "_projects_v_blocks_grid_row_2" USING btree ("background_svg_pattern_id");
  CREATE INDEX "_projects_v_blocks_grid_row_2_background_image_backgroun_idx" ON "_projects_v_blocks_grid_row_2" USING btree ("background_image_asset_id");
  CREATE INDEX "_projects_v_blocks_region_map_2_order_idx" ON "_projects_v_blocks_region_map_2" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_region_map_2_parent_id_idx" ON "_projects_v_blocks_region_map_2" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_region_map_2_path_idx" ON "_projects_v_blocks_region_map_2" USING btree ("_path");
  CREATE INDEX "_projects_v_blocks_region_map_2_locale_idx" ON "_projects_v_blocks_region_map_2" USING btree ("_locale");
  CREATE INDEX "_projects_v_blocks_community_carousel_2_order_idx" ON "_projects_v_blocks_community_carousel_2" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_community_carousel_2_parent_id_idx" ON "_projects_v_blocks_community_carousel_2" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_community_carousel_2_path_idx" ON "_projects_v_blocks_community_carousel_2" USING btree ("_path");
  CREATE INDEX "_projects_v_blocks_community_carousel_2_locale_idx" ON "_projects_v_blocks_community_carousel_2" USING btree ("_locale");
  CREATE INDEX "_projects_v_blocks_atlas_embed_2_order_idx" ON "_projects_v_blocks_atlas_embed_2" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_atlas_embed_2_parent_id_idx" ON "_projects_v_blocks_atlas_embed_2" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_atlas_embed_2_path_idx" ON "_projects_v_blocks_atlas_embed_2" USING btree ("_path");
  CREATE INDEX "_projects_v_blocks_atlas_embed_2_locale_idx" ON "_projects_v_blocks_atlas_embed_2" USING btree ("_locale");
  CREATE INDEX "_projects_v_blocks_cta1_2_links_order_idx" ON "_projects_v_blocks_cta1_2_links" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_cta1_2_links_parent_id_idx" ON "_projects_v_blocks_cta1_2_links" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_cta1_2_links_locale_idx" ON "_projects_v_blocks_cta1_2_links" USING btree ("_locale");
  CREATE INDEX "_projects_v_blocks_cta1_2_order_idx" ON "_projects_v_blocks_cta1_2" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_cta1_2_parent_id_idx" ON "_projects_v_blocks_cta1_2" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_cta1_2_path_idx" ON "_projects_v_blocks_cta1_2" USING btree ("_path");
  CREATE INDEX "_projects_v_blocks_cta1_2_locale_idx" ON "_projects_v_blocks_cta1_2" USING btree ("_locale");
  CREATE INDEX "_projects_v_blocks_cta1_2_background_background_svg_patt_idx" ON "_projects_v_blocks_cta1_2" USING btree ("background_svg_pattern_id");
  CREATE INDEX "_projects_v_blocks_cta1_2_background_image_background_im_idx" ON "_projects_v_blocks_cta1_2" USING btree ("background_image_asset_id");
  CREATE INDEX "_projects_v_blocks_submit_story_banner_2_order_idx" ON "_projects_v_blocks_submit_story_banner_2" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_submit_story_banner_2_parent_id_idx" ON "_projects_v_blocks_submit_story_banner_2" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_submit_story_banner_2_path_idx" ON "_projects_v_blocks_submit_story_banner_2" USING btree ("_path");
  CREATE INDEX "_projects_v_blocks_submit_story_banner_2_locale_idx" ON "_projects_v_blocks_submit_story_banner_2" USING btree ("_locale");
  CREATE INDEX "_projects_v_blocks_submit_story_banner_2_illustration_il_idx" ON "_projects_v_blocks_submit_story_banner_2" USING btree ("illustration_asset_id");
  CREATE INDEX "_projects_v_blocks_form_newsletter_2_order_idx" ON "_projects_v_blocks_form_newsletter_2" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_form_newsletter_2_parent_id_idx" ON "_projects_v_blocks_form_newsletter_2" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_form_newsletter_2_path_idx" ON "_projects_v_blocks_form_newsletter_2" USING btree ("_path");
  CREATE INDEX "_projects_v_blocks_form_newsletter_2_locale_idx" ON "_projects_v_blocks_form_newsletter_2" USING btree ("_locale");
  CREATE INDEX "_projects_v_blocks_logo_cloud1_2_images_order_idx" ON "_projects_v_blocks_logo_cloud1_2_images" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_logo_cloud1_2_images_parent_id_idx" ON "_projects_v_blocks_logo_cloud1_2_images" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_logo_cloud1_2_images_locale_idx" ON "_projects_v_blocks_logo_cloud1_2_images" USING btree ("_locale");
  CREATE INDEX "_projects_v_blocks_logo_cloud1_2_images_asset_idx" ON "_projects_v_blocks_logo_cloud1_2_images" USING btree ("asset_id");
  CREATE INDEX "_projects_v_blocks_logo_cloud1_2_order_idx" ON "_projects_v_blocks_logo_cloud1_2" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_logo_cloud1_2_parent_id_idx" ON "_projects_v_blocks_logo_cloud1_2" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_logo_cloud1_2_path_idx" ON "_projects_v_blocks_logo_cloud1_2" USING btree ("_path");
  CREATE INDEX "_projects_v_blocks_logo_cloud1_2_locale_idx" ON "_projects_v_blocks_logo_cloud1_2" USING btree ("_locale");
  CREATE INDEX "_projects_v_blocks_carousel2_2_order_idx" ON "_projects_v_blocks_carousel2_2" USING btree ("_order");
  CREATE INDEX "_projects_v_blocks_carousel2_2_parent_id_idx" ON "_projects_v_blocks_carousel2_2" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_blocks_carousel2_2_path_idx" ON "_projects_v_blocks_carousel2_2" USING btree ("_path");
  CREATE INDEX "_projects_v_blocks_carousel2_2_locale_idx" ON "_projects_v_blocks_carousel2_2" USING btree ("_locale");
  CREATE INDEX "_projects_v_version_regions_order_idx" ON "_projects_v_version_regions" USING btree ("order");
  CREATE INDEX "_projects_v_version_regions_parent_idx" ON "_projects_v_version_regions" USING btree ("parent_id");
  CREATE INDEX "_projects_v_version_coverage_area_order_idx" ON "_projects_v_version_coverage_area" USING btree ("_order");
  CREATE INDEX "_projects_v_version_coverage_area_parent_id_idx" ON "_projects_v_version_coverage_area" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_parent_idx" ON "_projects_v" USING btree ("parent_id");
  CREATE INDEX "_projects_v_version_version_slug_idx" ON "_projects_v" USING btree ("version_slug");
  CREATE INDEX "_projects_v_version_cover_image_version_cover_image_asse_idx" ON "_projects_v" USING btree ("version_cover_image_asset_id");
  CREATE INDEX "_projects_v_version_version_lead_organization_idx" ON "_projects_v" USING btree ("version_lead_organization_id");
  CREATE INDEX "_projects_v_version_logo_version_logo_asset_idx" ON "_projects_v" USING btree ("version_logo_asset_id");
  CREATE INDEX "_projects_v_version_og_image_version_og_image_asset_idx" ON "_projects_v" USING btree ("version_og_image_asset_id");
  CREATE INDEX "_projects_v_version_version_updated_at_idx" ON "_projects_v" USING btree ("version_updated_at");
  CREATE INDEX "_projects_v_version_version_created_at_idx" ON "_projects_v" USING btree ("version_created_at");
  CREATE INDEX "_projects_v_version_version__status_idx" ON "_projects_v" USING btree ("version__status");
  CREATE INDEX "_projects_v_created_at_idx" ON "_projects_v" USING btree ("created_at");
  CREATE INDEX "_projects_v_updated_at_idx" ON "_projects_v" USING btree ("updated_at");
  CREATE INDEX "_projects_v_snapshot_idx" ON "_projects_v" USING btree ("snapshot");
  CREATE INDEX "_projects_v_published_locale_idx" ON "_projects_v" USING btree ("published_locale");
  CREATE INDEX "_projects_v_latest_idx" ON "_projects_v" USING btree ("latest");
  CREATE INDEX "_projects_v_autosave_idx" ON "_projects_v" USING btree ("autosave");
  CREATE UNIQUE INDEX "_projects_v_locales_locale_parent_id_unique" ON "_projects_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_projects_v_rels_order_idx" ON "_projects_v_rels" USING btree ("order");
  CREATE INDEX "_projects_v_rels_parent_idx" ON "_projects_v_rels" USING btree ("parent_id");
  CREATE INDEX "_projects_v_rels_path_idx" ON "_projects_v_rels" USING btree ("path");
  CREATE INDEX "_projects_v_rels_locale_idx" ON "_projects_v_rels" USING btree ("locale");
  CREATE INDEX "_projects_v_rels_case_studies_id_idx" ON "_projects_v_rels" USING btree ("case_studies_id","locale");
  CREATE INDEX "_projects_v_rels_news_posts_id_idx" ON "_projects_v_rels" USING btree ("news_posts_id","locale");
  CREATE INDEX "_projects_v_rels_events_id_idx" ON "_projects_v_rels" USING btree ("events_id","locale");
  CREATE INDEX "_projects_v_rels_lived_experiences_id_idx" ON "_projects_v_rels" USING btree ("lived_experiences_id","locale");
  CREATE INDEX "_projects_v_rels_research_outputs_id_idx" ON "_projects_v_rels" USING btree ("research_outputs_id","locale");
  CREATE INDEX "_projects_v_rels_agendas_id_idx" ON "_projects_v_rels" USING btree ("agendas_id","locale");
  CREATE INDEX "_projects_v_rels_regional_communities_id_idx" ON "_projects_v_rels" USING btree ("regional_communities_id","locale");
  CREATE INDEX "_projects_v_rels_tags_id_idx" ON "_projects_v_rels" USING btree ("tags_id","locale");
  CREATE INDEX "_projects_v_rels_organizations_id_idx" ON "_projects_v_rels" USING btree ("organizations_id","locale");
  CREATE INDEX "_projects_v_rels_testimonials_id_idx" ON "_projects_v_rels" USING btree ("testimonials_id","locale");
  CREATE INDEX "project_pages_blocks_hero1_links_order_idx" ON "project_pages_blocks_hero1_links" USING btree ("_order");
  CREATE INDEX "project_pages_blocks_hero1_links_parent_id_idx" ON "project_pages_blocks_hero1_links" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "project_pages_blocks_hero1_links_locales_locale_parent_id_un" ON "project_pages_blocks_hero1_links_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "project_pages_blocks_hero1_order_idx" ON "project_pages_blocks_hero1" USING btree ("_order");
  CREATE INDEX "project_pages_blocks_hero1_parent_id_idx" ON "project_pages_blocks_hero1" USING btree ("_parent_id");
  CREATE INDEX "project_pages_blocks_hero1_path_idx" ON "project_pages_blocks_hero1" USING btree ("_path");
  CREATE INDEX "project_pages_blocks_hero1_image_image_asset_idx" ON "project_pages_blocks_hero1" USING btree ("image_asset_id");
  CREATE INDEX "project_pages_blocks_hero1_background_background_svg_pat_idx" ON "project_pages_blocks_hero1" USING btree ("background_svg_pattern_id");
  CREATE INDEX "project_pages_blocks_hero1_background_image_background_i_idx" ON "project_pages_blocks_hero1" USING btree ("background_image_asset_id");
  CREATE UNIQUE INDEX "project_pages_blocks_hero1_locales_locale_parent_id_unique" ON "project_pages_blocks_hero1_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "project_pages_blocks_hero2_links_order_idx" ON "project_pages_blocks_hero2_links" USING btree ("_order");
  CREATE INDEX "project_pages_blocks_hero2_links_parent_id_idx" ON "project_pages_blocks_hero2_links" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "project_pages_blocks_hero2_links_locales_locale_parent_id_un" ON "project_pages_blocks_hero2_links_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "project_pages_blocks_hero2_order_idx" ON "project_pages_blocks_hero2" USING btree ("_order");
  CREATE INDEX "project_pages_blocks_hero2_parent_id_idx" ON "project_pages_blocks_hero2" USING btree ("_parent_id");
  CREATE INDEX "project_pages_blocks_hero2_path_idx" ON "project_pages_blocks_hero2" USING btree ("_path");
  CREATE INDEX "project_pages_blocks_hero2_background_background_svg_pat_idx" ON "project_pages_blocks_hero2" USING btree ("background_svg_pattern_id");
  CREATE INDEX "project_pages_blocks_hero2_background_image_background_i_idx" ON "project_pages_blocks_hero2" USING btree ("background_image_asset_id");
  CREATE UNIQUE INDEX "project_pages_blocks_hero2_locales_locale_parent_id_unique" ON "project_pages_blocks_hero2_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "project_pages_blocks_section_header_order_idx" ON "project_pages_blocks_section_header" USING btree ("_order");
  CREATE INDEX "project_pages_blocks_section_header_parent_id_idx" ON "project_pages_blocks_section_header" USING btree ("_parent_id");
  CREATE INDEX "project_pages_blocks_section_header_path_idx" ON "project_pages_blocks_section_header" USING btree ("_path");
  CREATE UNIQUE INDEX "project_pages_blocks_section_header_locales_locale_parent_id" ON "project_pages_blocks_section_header_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "project_pages_blocks_split_content_order_idx" ON "project_pages_blocks_split_content" USING btree ("_order");
  CREATE INDEX "project_pages_blocks_split_content_parent_id_idx" ON "project_pages_blocks_split_content" USING btree ("_parent_id");
  CREATE INDEX "project_pages_blocks_split_content_path_idx" ON "project_pages_blocks_split_content" USING btree ("_path");
  CREATE UNIQUE INDEX "project_pages_blocks_split_content_locales_locale_parent_id_" ON "project_pages_blocks_split_content_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "project_pages_blocks_split_image_order_idx" ON "project_pages_blocks_split_image" USING btree ("_order");
  CREATE INDEX "project_pages_blocks_split_image_parent_id_idx" ON "project_pages_blocks_split_image" USING btree ("_parent_id");
  CREATE INDEX "project_pages_blocks_split_image_path_idx" ON "project_pages_blocks_split_image" USING btree ("_path");
  CREATE INDEX "project_pages_blocks_split_image_image_image_asset_idx" ON "project_pages_blocks_split_image" USING btree ("image_asset_id");
  CREATE UNIQUE INDEX "project_pages_blocks_split_image_locales_locale_parent_id_un" ON "project_pages_blocks_split_image_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "project_pages_blocks_split_row_order_idx" ON "project_pages_blocks_split_row" USING btree ("_order");
  CREATE INDEX "project_pages_blocks_split_row_parent_id_idx" ON "project_pages_blocks_split_row" USING btree ("_parent_id");
  CREATE INDEX "project_pages_blocks_split_row_path_idx" ON "project_pages_blocks_split_row" USING btree ("_path");
  CREATE INDEX "project_pages_blocks_text_section_order_idx" ON "project_pages_blocks_text_section" USING btree ("_order");
  CREATE INDEX "project_pages_blocks_text_section_parent_id_idx" ON "project_pages_blocks_text_section" USING btree ("_parent_id");
  CREATE INDEX "project_pages_blocks_text_section_path_idx" ON "project_pages_blocks_text_section" USING btree ("_path");
  CREATE UNIQUE INDEX "project_pages_blocks_text_section_locales_locale_parent_id_u" ON "project_pages_blocks_text_section_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "project_pages_blocks_pictures_items_order_idx" ON "project_pages_blocks_pictures_items" USING btree ("_order");
  CREATE INDEX "project_pages_blocks_pictures_items_parent_id_idx" ON "project_pages_blocks_pictures_items" USING btree ("_parent_id");
  CREATE INDEX "project_pages_blocks_pictures_items_image_idx" ON "project_pages_blocks_pictures_items" USING btree ("image_id");
  CREATE UNIQUE INDEX "project_pages_blocks_pictures_items_locales_locale_parent_id" ON "project_pages_blocks_pictures_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "project_pages_blocks_pictures_order_idx" ON "project_pages_blocks_pictures" USING btree ("_order");
  CREATE INDEX "project_pages_blocks_pictures_parent_id_idx" ON "project_pages_blocks_pictures" USING btree ("_parent_id");
  CREATE INDEX "project_pages_blocks_pictures_path_idx" ON "project_pages_blocks_pictures" USING btree ("_path");
  CREATE UNIQUE INDEX "project_pages_blocks_pictures_locales_locale_parent_id_uniqu" ON "project_pages_blocks_pictures_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "project_pages_blocks_carousel1_images_order_idx" ON "project_pages_blocks_carousel1_images" USING btree ("_order");
  CREATE INDEX "project_pages_blocks_carousel1_images_parent_id_idx" ON "project_pages_blocks_carousel1_images" USING btree ("_parent_id");
  CREATE INDEX "project_pages_blocks_carousel1_images_asset_idx" ON "project_pages_blocks_carousel1_images" USING btree ("asset_id");
  CREATE UNIQUE INDEX "project_pages_blocks_carousel1_images_locales_locale_parent_" ON "project_pages_blocks_carousel1_images_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "project_pages_blocks_carousel1_order_idx" ON "project_pages_blocks_carousel1" USING btree ("_order");
  CREATE INDEX "project_pages_blocks_carousel1_parent_id_idx" ON "project_pages_blocks_carousel1" USING btree ("_parent_id");
  CREATE INDEX "project_pages_blocks_carousel1_path_idx" ON "project_pages_blocks_carousel1" USING btree ("_path");
  CREATE INDEX "project_pages_blocks_carousel1_background_background_svg_idx" ON "project_pages_blocks_carousel1" USING btree ("background_svg_pattern_id");
  CREATE INDEX "project_pages_blocks_carousel1_background_image_backgrou_idx" ON "project_pages_blocks_carousel1" USING btree ("background_image_asset_id");
  CREATE UNIQUE INDEX "project_pages_blocks_carousel1_locales_locale_parent_id_uniq" ON "project_pages_blocks_carousel1_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "project_pages_blocks_timeline_row_timelines_order_idx" ON "project_pages_blocks_timeline_row_timelines" USING btree ("_order");
  CREATE INDEX "project_pages_blocks_timeline_row_timelines_parent_id_idx" ON "project_pages_blocks_timeline_row_timelines" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "project_pages_blocks_timeline_row_timelines_locales_locale_p" ON "project_pages_blocks_timeline_row_timelines_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "project_pages_blocks_timeline_row_order_idx" ON "project_pages_blocks_timeline_row" USING btree ("_order");
  CREATE INDEX "project_pages_blocks_timeline_row_parent_id_idx" ON "project_pages_blocks_timeline_row" USING btree ("_parent_id");
  CREATE INDEX "project_pages_blocks_timeline_row_path_idx" ON "project_pages_blocks_timeline_row" USING btree ("_path");
  CREATE INDEX "project_pages_blocks_faqs_faqs_order_idx" ON "project_pages_blocks_faqs_faqs" USING btree ("_order");
  CREATE INDEX "project_pages_blocks_faqs_faqs_parent_id_idx" ON "project_pages_blocks_faqs_faqs" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "project_pages_blocks_faqs_faqs_locales_locale_parent_id_uniq" ON "project_pages_blocks_faqs_faqs_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "project_pages_blocks_faqs_order_idx" ON "project_pages_blocks_faqs" USING btree ("_order");
  CREATE INDEX "project_pages_blocks_faqs_parent_id_idx" ON "project_pages_blocks_faqs" USING btree ("_parent_id");
  CREATE INDEX "project_pages_blocks_faqs_path_idx" ON "project_pages_blocks_faqs" USING btree ("_path");
  CREATE INDEX "project_pages_blocks_content_feed_kinds_order_idx" ON "project_pages_blocks_content_feed_kinds" USING btree ("order");
  CREATE INDEX "project_pages_blocks_content_feed_kinds_parent_idx" ON "project_pages_blocks_content_feed_kinds" USING btree ("parent_id");
  CREATE INDEX "project_pages_blocks_content_feed_filters_regions_order_idx" ON "project_pages_blocks_content_feed_filters_regions" USING btree ("order");
  CREATE INDEX "project_pages_blocks_content_feed_filters_regions_parent_idx" ON "project_pages_blocks_content_feed_filters_regions" USING btree ("parent_id");
  CREATE INDEX "project_pages_blocks_content_feed_order_idx" ON "project_pages_blocks_content_feed" USING btree ("_order");
  CREATE INDEX "project_pages_blocks_content_feed_parent_id_idx" ON "project_pages_blocks_content_feed" USING btree ("_parent_id");
  CREATE INDEX "project_pages_blocks_content_feed_path_idx" ON "project_pages_blocks_content_feed" USING btree ("_path");
  CREATE UNIQUE INDEX "project_pages_blocks_content_feed_locales_locale_parent_id_u" ON "project_pages_blocks_content_feed_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "project_pages_blocks_key_figures_items_order_idx" ON "project_pages_blocks_key_figures_items" USING btree ("_order");
  CREATE INDEX "project_pages_blocks_key_figures_items_parent_id_idx" ON "project_pages_blocks_key_figures_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "project_pages_blocks_key_figures_items_locales_locale_parent" ON "project_pages_blocks_key_figures_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "project_pages_blocks_key_figures_order_idx" ON "project_pages_blocks_key_figures" USING btree ("_order");
  CREATE INDEX "project_pages_blocks_key_figures_parent_id_idx" ON "project_pages_blocks_key_figures" USING btree ("_parent_id");
  CREATE INDEX "project_pages_blocks_key_figures_path_idx" ON "project_pages_blocks_key_figures" USING btree ("_path");
  CREATE UNIQUE INDEX "project_pages_blocks_key_figures_locales_locale_parent_id_un" ON "project_pages_blocks_key_figures_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "project_pages_blocks_chart_annotations_order_idx" ON "project_pages_blocks_chart_annotations" USING btree ("_order");
  CREATE INDEX "project_pages_blocks_chart_annotations_parent_id_idx" ON "project_pages_blocks_chart_annotations" USING btree ("_parent_id");
  CREATE INDEX "project_pages_blocks_chart_order_idx" ON "project_pages_blocks_chart" USING btree ("_order");
  CREATE INDEX "project_pages_blocks_chart_parent_id_idx" ON "project_pages_blocks_chart" USING btree ("_parent_id");
  CREATE INDEX "project_pages_blocks_chart_path_idx" ON "project_pages_blocks_chart" USING btree ("_path");
  CREATE UNIQUE INDEX "project_pages_blocks_chart_locales_locale_parent_id_unique" ON "project_pages_blocks_chart_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "project_pages_blocks_data_table_order_idx" ON "project_pages_blocks_data_table" USING btree ("_order");
  CREATE INDEX "project_pages_blocks_data_table_parent_id_idx" ON "project_pages_blocks_data_table" USING btree ("_parent_id");
  CREATE INDEX "project_pages_blocks_data_table_path_idx" ON "project_pages_blocks_data_table" USING btree ("_path");
  CREATE UNIQUE INDEX "project_pages_blocks_data_table_locales_locale_parent_id_uni" ON "project_pages_blocks_data_table_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "project_pages_blocks_events_calendar_order_idx" ON "project_pages_blocks_events_calendar" USING btree ("_order");
  CREATE INDEX "project_pages_blocks_events_calendar_parent_id_idx" ON "project_pages_blocks_events_calendar" USING btree ("_parent_id");
  CREATE INDEX "project_pages_blocks_events_calendar_path_idx" ON "project_pages_blocks_events_calendar" USING btree ("_path");
  CREATE UNIQUE INDEX "project_pages_blocks_events_calendar_locales_locale_parent_i" ON "project_pages_blocks_events_calendar_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "project_pages_blocks_people_widget_order_idx" ON "project_pages_blocks_people_widget" USING btree ("_order");
  CREATE INDEX "project_pages_blocks_people_widget_parent_id_idx" ON "project_pages_blocks_people_widget" USING btree ("_parent_id");
  CREATE INDEX "project_pages_blocks_people_widget_path_idx" ON "project_pages_blocks_people_widget" USING btree ("_path");
  CREATE UNIQUE INDEX "project_pages_blocks_people_widget_locales_locale_parent_id_" ON "project_pages_blocks_people_widget_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "project_pages_blocks_grid_card_order_idx" ON "project_pages_blocks_grid_card" USING btree ("_order");
  CREATE INDEX "project_pages_blocks_grid_card_parent_id_idx" ON "project_pages_blocks_grid_card" USING btree ("_parent_id");
  CREATE INDEX "project_pages_blocks_grid_card_path_idx" ON "project_pages_blocks_grid_card" USING btree ("_path");
  CREATE INDEX "project_pages_blocks_grid_card_image_image_asset_idx" ON "project_pages_blocks_grid_card" USING btree ("image_asset_id");
  CREATE UNIQUE INDEX "project_pages_blocks_grid_card_locales_locale_parent_id_uniq" ON "project_pages_blocks_grid_card_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "project_pages_blocks_grid_agenda_order_idx" ON "project_pages_blocks_grid_agenda" USING btree ("_order");
  CREATE INDEX "project_pages_blocks_grid_agenda_parent_id_idx" ON "project_pages_blocks_grid_agenda" USING btree ("_parent_id");
  CREATE INDEX "project_pages_blocks_grid_agenda_path_idx" ON "project_pages_blocks_grid_agenda" USING btree ("_path");
  CREATE INDEX "project_pages_blocks_grid_agenda_agenda_idx" ON "project_pages_blocks_grid_agenda" USING btree ("agenda_id");
  CREATE INDEX "project_pages_blocks_grid_news_order_idx" ON "project_pages_blocks_grid_news" USING btree ("_order");
  CREATE INDEX "project_pages_blocks_grid_news_parent_id_idx" ON "project_pages_blocks_grid_news" USING btree ("_parent_id");
  CREATE INDEX "project_pages_blocks_grid_news_path_idx" ON "project_pages_blocks_grid_news" USING btree ("_path");
  CREATE INDEX "project_pages_blocks_grid_news_news_post_idx" ON "project_pages_blocks_grid_news" USING btree ("news_post_id");
  CREATE UNIQUE INDEX "project_pages_blocks_grid_news_locales_locale_parent_id_uniq" ON "project_pages_blocks_grid_news_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "project_pages_blocks_grid_row_order_idx" ON "project_pages_blocks_grid_row" USING btree ("_order");
  CREATE INDEX "project_pages_blocks_grid_row_parent_id_idx" ON "project_pages_blocks_grid_row" USING btree ("_parent_id");
  CREATE INDEX "project_pages_blocks_grid_row_path_idx" ON "project_pages_blocks_grid_row" USING btree ("_path");
  CREATE INDEX "project_pages_blocks_grid_row_header_image_header_image__idx" ON "project_pages_blocks_grid_row" USING btree ("header_image_asset_id");
  CREATE INDEX "project_pages_blocks_grid_row_background_background_svg__idx" ON "project_pages_blocks_grid_row" USING btree ("background_svg_pattern_id");
  CREATE INDEX "project_pages_blocks_grid_row_background_image_backgroun_idx" ON "project_pages_blocks_grid_row" USING btree ("background_image_asset_id");
  CREATE UNIQUE INDEX "project_pages_blocks_grid_row_locales_locale_parent_id_uniqu" ON "project_pages_blocks_grid_row_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "project_pages_blocks_region_map_order_idx" ON "project_pages_blocks_region_map" USING btree ("_order");
  CREATE INDEX "project_pages_blocks_region_map_parent_id_idx" ON "project_pages_blocks_region_map" USING btree ("_parent_id");
  CREATE INDEX "project_pages_blocks_region_map_path_idx" ON "project_pages_blocks_region_map" USING btree ("_path");
  CREATE UNIQUE INDEX "project_pages_blocks_region_map_locales_locale_parent_id_uni" ON "project_pages_blocks_region_map_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "project_pages_blocks_community_carousel_order_idx" ON "project_pages_blocks_community_carousel" USING btree ("_order");
  CREATE INDEX "project_pages_blocks_community_carousel_parent_id_idx" ON "project_pages_blocks_community_carousel" USING btree ("_parent_id");
  CREATE INDEX "project_pages_blocks_community_carousel_path_idx" ON "project_pages_blocks_community_carousel" USING btree ("_path");
  CREATE UNIQUE INDEX "project_pages_blocks_community_carousel_locales_locale_paren" ON "project_pages_blocks_community_carousel_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "project_pages_blocks_atlas_embed_order_idx" ON "project_pages_blocks_atlas_embed" USING btree ("_order");
  CREATE INDEX "project_pages_blocks_atlas_embed_parent_id_idx" ON "project_pages_blocks_atlas_embed" USING btree ("_parent_id");
  CREATE INDEX "project_pages_blocks_atlas_embed_path_idx" ON "project_pages_blocks_atlas_embed" USING btree ("_path");
  CREATE INDEX "project_pages_blocks_cta1_links_order_idx" ON "project_pages_blocks_cta1_links" USING btree ("_order");
  CREATE INDEX "project_pages_blocks_cta1_links_parent_id_idx" ON "project_pages_blocks_cta1_links" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "project_pages_blocks_cta1_links_locales_locale_parent_id_uni" ON "project_pages_blocks_cta1_links_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "project_pages_blocks_cta1_order_idx" ON "project_pages_blocks_cta1" USING btree ("_order");
  CREATE INDEX "project_pages_blocks_cta1_parent_id_idx" ON "project_pages_blocks_cta1" USING btree ("_parent_id");
  CREATE INDEX "project_pages_blocks_cta1_path_idx" ON "project_pages_blocks_cta1" USING btree ("_path");
  CREATE INDEX "project_pages_blocks_cta1_background_background_svg_patt_idx" ON "project_pages_blocks_cta1" USING btree ("background_svg_pattern_id");
  CREATE INDEX "project_pages_blocks_cta1_background_image_background_im_idx" ON "project_pages_blocks_cta1" USING btree ("background_image_asset_id");
  CREATE UNIQUE INDEX "project_pages_blocks_cta1_locales_locale_parent_id_unique" ON "project_pages_blocks_cta1_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "project_pages_blocks_submit_story_banner_order_idx" ON "project_pages_blocks_submit_story_banner" USING btree ("_order");
  CREATE INDEX "project_pages_blocks_submit_story_banner_parent_id_idx" ON "project_pages_blocks_submit_story_banner" USING btree ("_parent_id");
  CREATE INDEX "project_pages_blocks_submit_story_banner_path_idx" ON "project_pages_blocks_submit_story_banner" USING btree ("_path");
  CREATE INDEX "project_pages_blocks_submit_story_banner_illustration_il_idx" ON "project_pages_blocks_submit_story_banner" USING btree ("illustration_asset_id");
  CREATE UNIQUE INDEX "project_pages_blocks_submit_story_banner_locales_locale_pare" ON "project_pages_blocks_submit_story_banner_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "project_pages_blocks_form_newsletter_order_idx" ON "project_pages_blocks_form_newsletter" USING btree ("_order");
  CREATE INDEX "project_pages_blocks_form_newsletter_parent_id_idx" ON "project_pages_blocks_form_newsletter" USING btree ("_parent_id");
  CREATE INDEX "project_pages_blocks_form_newsletter_path_idx" ON "project_pages_blocks_form_newsletter" USING btree ("_path");
  CREATE UNIQUE INDEX "project_pages_blocks_form_newsletter_locales_locale_parent_i" ON "project_pages_blocks_form_newsletter_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "project_pages_blocks_logo_cloud1_images_order_idx" ON "project_pages_blocks_logo_cloud1_images" USING btree ("_order");
  CREATE INDEX "project_pages_blocks_logo_cloud1_images_parent_id_idx" ON "project_pages_blocks_logo_cloud1_images" USING btree ("_parent_id");
  CREATE INDEX "project_pages_blocks_logo_cloud1_images_asset_idx" ON "project_pages_blocks_logo_cloud1_images" USING btree ("asset_id");
  CREATE UNIQUE INDEX "project_pages_blocks_logo_cloud1_images_locales_locale_paren" ON "project_pages_blocks_logo_cloud1_images_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "project_pages_blocks_logo_cloud1_order_idx" ON "project_pages_blocks_logo_cloud1" USING btree ("_order");
  CREATE INDEX "project_pages_blocks_logo_cloud1_parent_id_idx" ON "project_pages_blocks_logo_cloud1" USING btree ("_parent_id");
  CREATE INDEX "project_pages_blocks_logo_cloud1_path_idx" ON "project_pages_blocks_logo_cloud1" USING btree ("_path");
  CREATE UNIQUE INDEX "project_pages_blocks_logo_cloud1_locales_locale_parent_id_un" ON "project_pages_blocks_logo_cloud1_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "project_pages_blocks_carousel2_order_idx" ON "project_pages_blocks_carousel2" USING btree ("_order");
  CREATE INDEX "project_pages_blocks_carousel2_parent_id_idx" ON "project_pages_blocks_carousel2" USING btree ("_parent_id");
  CREATE INDEX "project_pages_blocks_carousel2_path_idx" ON "project_pages_blocks_carousel2" USING btree ("_path");
  CREATE UNIQUE INDEX "project_pages_blocks_carousel2_locales_locale_parent_id_uniq" ON "project_pages_blocks_carousel2_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "project_pages_blocks_hero1_2_links_order_idx" ON "project_pages_blocks_hero1_2_links" USING btree ("_order");
  CREATE INDEX "project_pages_blocks_hero1_2_links_parent_id_idx" ON "project_pages_blocks_hero1_2_links" USING btree ("_parent_id");
  CREATE INDEX "project_pages_blocks_hero1_2_links_locale_idx" ON "project_pages_blocks_hero1_2_links" USING btree ("_locale");
  CREATE INDEX "project_pages_blocks_hero1_2_order_idx" ON "project_pages_blocks_hero1_2" USING btree ("_order");
  CREATE INDEX "project_pages_blocks_hero1_2_parent_id_idx" ON "project_pages_blocks_hero1_2" USING btree ("_parent_id");
  CREATE INDEX "project_pages_blocks_hero1_2_path_idx" ON "project_pages_blocks_hero1_2" USING btree ("_path");
  CREATE INDEX "project_pages_blocks_hero1_2_locale_idx" ON "project_pages_blocks_hero1_2" USING btree ("_locale");
  CREATE INDEX "project_pages_blocks_hero1_2_image_image_asset_idx" ON "project_pages_blocks_hero1_2" USING btree ("image_asset_id");
  CREATE INDEX "project_pages_blocks_hero1_2_background_background_svg_p_idx" ON "project_pages_blocks_hero1_2" USING btree ("background_svg_pattern_id");
  CREATE INDEX "project_pages_blocks_hero1_2_background_image_background_idx" ON "project_pages_blocks_hero1_2" USING btree ("background_image_asset_id");
  CREATE INDEX "project_pages_blocks_hero2_2_links_order_idx" ON "project_pages_blocks_hero2_2_links" USING btree ("_order");
  CREATE INDEX "project_pages_blocks_hero2_2_links_parent_id_idx" ON "project_pages_blocks_hero2_2_links" USING btree ("_parent_id");
  CREATE INDEX "project_pages_blocks_hero2_2_links_locale_idx" ON "project_pages_blocks_hero2_2_links" USING btree ("_locale");
  CREATE INDEX "project_pages_blocks_hero2_2_order_idx" ON "project_pages_blocks_hero2_2" USING btree ("_order");
  CREATE INDEX "project_pages_blocks_hero2_2_parent_id_idx" ON "project_pages_blocks_hero2_2" USING btree ("_parent_id");
  CREATE INDEX "project_pages_blocks_hero2_2_path_idx" ON "project_pages_blocks_hero2_2" USING btree ("_path");
  CREATE INDEX "project_pages_blocks_hero2_2_locale_idx" ON "project_pages_blocks_hero2_2" USING btree ("_locale");
  CREATE INDEX "project_pages_blocks_hero2_2_background_background_svg_p_idx" ON "project_pages_blocks_hero2_2" USING btree ("background_svg_pattern_id");
  CREATE INDEX "project_pages_blocks_hero2_2_background_image_background_idx" ON "project_pages_blocks_hero2_2" USING btree ("background_image_asset_id");
  CREATE INDEX "project_pages_blocks_section_header_2_order_idx" ON "project_pages_blocks_section_header_2" USING btree ("_order");
  CREATE INDEX "project_pages_blocks_section_header_2_parent_id_idx" ON "project_pages_blocks_section_header_2" USING btree ("_parent_id");
  CREATE INDEX "project_pages_blocks_section_header_2_path_idx" ON "project_pages_blocks_section_header_2" USING btree ("_path");
  CREATE INDEX "project_pages_blocks_section_header_2_locale_idx" ON "project_pages_blocks_section_header_2" USING btree ("_locale");
  CREATE INDEX "project_pages_blocks_split_content_2_order_idx" ON "project_pages_blocks_split_content_2" USING btree ("_order");
  CREATE INDEX "project_pages_blocks_split_content_2_parent_id_idx" ON "project_pages_blocks_split_content_2" USING btree ("_parent_id");
  CREATE INDEX "project_pages_blocks_split_content_2_path_idx" ON "project_pages_blocks_split_content_2" USING btree ("_path");
  CREATE INDEX "project_pages_blocks_split_content_2_locale_idx" ON "project_pages_blocks_split_content_2" USING btree ("_locale");
  CREATE INDEX "project_pages_blocks_split_image_2_order_idx" ON "project_pages_blocks_split_image_2" USING btree ("_order");
  CREATE INDEX "project_pages_blocks_split_image_2_parent_id_idx" ON "project_pages_blocks_split_image_2" USING btree ("_parent_id");
  CREATE INDEX "project_pages_blocks_split_image_2_path_idx" ON "project_pages_blocks_split_image_2" USING btree ("_path");
  CREATE INDEX "project_pages_blocks_split_image_2_locale_idx" ON "project_pages_blocks_split_image_2" USING btree ("_locale");
  CREATE INDEX "project_pages_blocks_split_image_2_image_image_asset_idx" ON "project_pages_blocks_split_image_2" USING btree ("image_asset_id");
  CREATE INDEX "project_pages_blocks_split_row_2_order_idx" ON "project_pages_blocks_split_row_2" USING btree ("_order");
  CREATE INDEX "project_pages_blocks_split_row_2_parent_id_idx" ON "project_pages_blocks_split_row_2" USING btree ("_parent_id");
  CREATE INDEX "project_pages_blocks_split_row_2_path_idx" ON "project_pages_blocks_split_row_2" USING btree ("_path");
  CREATE INDEX "project_pages_blocks_split_row_2_locale_idx" ON "project_pages_blocks_split_row_2" USING btree ("_locale");
  CREATE INDEX "project_pages_blocks_text_section_2_order_idx" ON "project_pages_blocks_text_section_2" USING btree ("_order");
  CREATE INDEX "project_pages_blocks_text_section_2_parent_id_idx" ON "project_pages_blocks_text_section_2" USING btree ("_parent_id");
  CREATE INDEX "project_pages_blocks_text_section_2_path_idx" ON "project_pages_blocks_text_section_2" USING btree ("_path");
  CREATE INDEX "project_pages_blocks_text_section_2_locale_idx" ON "project_pages_blocks_text_section_2" USING btree ("_locale");
  CREATE INDEX "project_pages_blocks_pictures_2_items_order_idx" ON "project_pages_blocks_pictures_2_items" USING btree ("_order");
  CREATE INDEX "project_pages_blocks_pictures_2_items_parent_id_idx" ON "project_pages_blocks_pictures_2_items" USING btree ("_parent_id");
  CREATE INDEX "project_pages_blocks_pictures_2_items_locale_idx" ON "project_pages_blocks_pictures_2_items" USING btree ("_locale");
  CREATE INDEX "project_pages_blocks_pictures_2_items_image_idx" ON "project_pages_blocks_pictures_2_items" USING btree ("image_id");
  CREATE INDEX "project_pages_blocks_pictures_2_order_idx" ON "project_pages_blocks_pictures_2" USING btree ("_order");
  CREATE INDEX "project_pages_blocks_pictures_2_parent_id_idx" ON "project_pages_blocks_pictures_2" USING btree ("_parent_id");
  CREATE INDEX "project_pages_blocks_pictures_2_path_idx" ON "project_pages_blocks_pictures_2" USING btree ("_path");
  CREATE INDEX "project_pages_blocks_pictures_2_locale_idx" ON "project_pages_blocks_pictures_2" USING btree ("_locale");
  CREATE INDEX "project_pages_blocks_carousel1_2_images_order_idx" ON "project_pages_blocks_carousel1_2_images" USING btree ("_order");
  CREATE INDEX "project_pages_blocks_carousel1_2_images_parent_id_idx" ON "project_pages_blocks_carousel1_2_images" USING btree ("_parent_id");
  CREATE INDEX "project_pages_blocks_carousel1_2_images_locale_idx" ON "project_pages_blocks_carousel1_2_images" USING btree ("_locale");
  CREATE INDEX "project_pages_blocks_carousel1_2_images_asset_idx" ON "project_pages_blocks_carousel1_2_images" USING btree ("asset_id");
  CREATE INDEX "project_pages_blocks_carousel1_2_order_idx" ON "project_pages_blocks_carousel1_2" USING btree ("_order");
  CREATE INDEX "project_pages_blocks_carousel1_2_parent_id_idx" ON "project_pages_blocks_carousel1_2" USING btree ("_parent_id");
  CREATE INDEX "project_pages_blocks_carousel1_2_path_idx" ON "project_pages_blocks_carousel1_2" USING btree ("_path");
  CREATE INDEX "project_pages_blocks_carousel1_2_locale_idx" ON "project_pages_blocks_carousel1_2" USING btree ("_locale");
  CREATE INDEX "project_pages_blocks_carousel1_2_background_background_s_idx" ON "project_pages_blocks_carousel1_2" USING btree ("background_svg_pattern_id");
  CREATE INDEX "project_pages_blocks_carousel1_2_background_image_backgr_idx" ON "project_pages_blocks_carousel1_2" USING btree ("background_image_asset_id");
  CREATE INDEX "project_pages_blocks_timeline_row_2_timelines_order_idx" ON "project_pages_blocks_timeline_row_2_timelines" USING btree ("_order");
  CREATE INDEX "project_pages_blocks_timeline_row_2_timelines_parent_id_idx" ON "project_pages_blocks_timeline_row_2_timelines" USING btree ("_parent_id");
  CREATE INDEX "project_pages_blocks_timeline_row_2_timelines_locale_idx" ON "project_pages_blocks_timeline_row_2_timelines" USING btree ("_locale");
  CREATE INDEX "project_pages_blocks_timeline_row_2_order_idx" ON "project_pages_blocks_timeline_row_2" USING btree ("_order");
  CREATE INDEX "project_pages_blocks_timeline_row_2_parent_id_idx" ON "project_pages_blocks_timeline_row_2" USING btree ("_parent_id");
  CREATE INDEX "project_pages_blocks_timeline_row_2_path_idx" ON "project_pages_blocks_timeline_row_2" USING btree ("_path");
  CREATE INDEX "project_pages_blocks_timeline_row_2_locale_idx" ON "project_pages_blocks_timeline_row_2" USING btree ("_locale");
  CREATE INDEX "project_pages_blocks_faqs_2_faqs_order_idx" ON "project_pages_blocks_faqs_2_faqs" USING btree ("_order");
  CREATE INDEX "project_pages_blocks_faqs_2_faqs_parent_id_idx" ON "project_pages_blocks_faqs_2_faqs" USING btree ("_parent_id");
  CREATE INDEX "project_pages_blocks_faqs_2_faqs_locale_idx" ON "project_pages_blocks_faqs_2_faqs" USING btree ("_locale");
  CREATE INDEX "project_pages_blocks_faqs_2_order_idx" ON "project_pages_blocks_faqs_2" USING btree ("_order");
  CREATE INDEX "project_pages_blocks_faqs_2_parent_id_idx" ON "project_pages_blocks_faqs_2" USING btree ("_parent_id");
  CREATE INDEX "project_pages_blocks_faqs_2_path_idx" ON "project_pages_blocks_faqs_2" USING btree ("_path");
  CREATE INDEX "project_pages_blocks_faqs_2_locale_idx" ON "project_pages_blocks_faqs_2" USING btree ("_locale");
  CREATE INDEX "project_pages_blocks_content_feed_2_kinds_order_idx" ON "project_pages_blocks_content_feed_2_kinds" USING btree ("order");
  CREATE INDEX "project_pages_blocks_content_feed_2_kinds_parent_idx" ON "project_pages_blocks_content_feed_2_kinds" USING btree ("parent_id");
  CREATE INDEX "project_pages_blocks_content_feed_2_kinds_locale_idx" ON "project_pages_blocks_content_feed_2_kinds" USING btree ("locale");
  CREATE INDEX "project_pages_blocks_content_feed_2_filters_regions_order_idx" ON "project_pages_blocks_content_feed_2_filters_regions" USING btree ("order");
  CREATE INDEX "project_pages_blocks_content_feed_2_filters_regions_parent_idx" ON "project_pages_blocks_content_feed_2_filters_regions" USING btree ("parent_id");
  CREATE INDEX "project_pages_blocks_content_feed_2_filters_regions_locale_idx" ON "project_pages_blocks_content_feed_2_filters_regions" USING btree ("locale");
  CREATE INDEX "project_pages_blocks_content_feed_2_order_idx" ON "project_pages_blocks_content_feed_2" USING btree ("_order");
  CREATE INDEX "project_pages_blocks_content_feed_2_parent_id_idx" ON "project_pages_blocks_content_feed_2" USING btree ("_parent_id");
  CREATE INDEX "project_pages_blocks_content_feed_2_path_idx" ON "project_pages_blocks_content_feed_2" USING btree ("_path");
  CREATE INDEX "project_pages_blocks_content_feed_2_locale_idx" ON "project_pages_blocks_content_feed_2" USING btree ("_locale");
  CREATE INDEX "project_pages_blocks_key_figures_2_items_order_idx" ON "project_pages_blocks_key_figures_2_items" USING btree ("_order");
  CREATE INDEX "project_pages_blocks_key_figures_2_items_parent_id_idx" ON "project_pages_blocks_key_figures_2_items" USING btree ("_parent_id");
  CREATE INDEX "project_pages_blocks_key_figures_2_items_locale_idx" ON "project_pages_blocks_key_figures_2_items" USING btree ("_locale");
  CREATE INDEX "project_pages_blocks_key_figures_2_order_idx" ON "project_pages_blocks_key_figures_2" USING btree ("_order");
  CREATE INDEX "project_pages_blocks_key_figures_2_parent_id_idx" ON "project_pages_blocks_key_figures_2" USING btree ("_parent_id");
  CREATE INDEX "project_pages_blocks_key_figures_2_path_idx" ON "project_pages_blocks_key_figures_2" USING btree ("_path");
  CREATE INDEX "project_pages_blocks_key_figures_2_locale_idx" ON "project_pages_blocks_key_figures_2" USING btree ("_locale");
  CREATE INDEX "project_pages_blocks_chart_2_annotations_order_idx" ON "project_pages_blocks_chart_2_annotations" USING btree ("_order");
  CREATE INDEX "project_pages_blocks_chart_2_annotations_parent_id_idx" ON "project_pages_blocks_chart_2_annotations" USING btree ("_parent_id");
  CREATE INDEX "project_pages_blocks_chart_2_annotations_locale_idx" ON "project_pages_blocks_chart_2_annotations" USING btree ("_locale");
  CREATE INDEX "project_pages_blocks_chart_2_order_idx" ON "project_pages_blocks_chart_2" USING btree ("_order");
  CREATE INDEX "project_pages_blocks_chart_2_parent_id_idx" ON "project_pages_blocks_chart_2" USING btree ("_parent_id");
  CREATE INDEX "project_pages_blocks_chart_2_path_idx" ON "project_pages_blocks_chart_2" USING btree ("_path");
  CREATE INDEX "project_pages_blocks_chart_2_locale_idx" ON "project_pages_blocks_chart_2" USING btree ("_locale");
  CREATE INDEX "project_pages_blocks_data_table_2_order_idx" ON "project_pages_blocks_data_table_2" USING btree ("_order");
  CREATE INDEX "project_pages_blocks_data_table_2_parent_id_idx" ON "project_pages_blocks_data_table_2" USING btree ("_parent_id");
  CREATE INDEX "project_pages_blocks_data_table_2_path_idx" ON "project_pages_blocks_data_table_2" USING btree ("_path");
  CREATE INDEX "project_pages_blocks_data_table_2_locale_idx" ON "project_pages_blocks_data_table_2" USING btree ("_locale");
  CREATE INDEX "project_pages_blocks_events_calendar_2_order_idx" ON "project_pages_blocks_events_calendar_2" USING btree ("_order");
  CREATE INDEX "project_pages_blocks_events_calendar_2_parent_id_idx" ON "project_pages_blocks_events_calendar_2" USING btree ("_parent_id");
  CREATE INDEX "project_pages_blocks_events_calendar_2_path_idx" ON "project_pages_blocks_events_calendar_2" USING btree ("_path");
  CREATE INDEX "project_pages_blocks_events_calendar_2_locale_idx" ON "project_pages_blocks_events_calendar_2" USING btree ("_locale");
  CREATE INDEX "project_pages_blocks_people_widget_2_order_idx" ON "project_pages_blocks_people_widget_2" USING btree ("_order");
  CREATE INDEX "project_pages_blocks_people_widget_2_parent_id_idx" ON "project_pages_blocks_people_widget_2" USING btree ("_parent_id");
  CREATE INDEX "project_pages_blocks_people_widget_2_path_idx" ON "project_pages_blocks_people_widget_2" USING btree ("_path");
  CREATE INDEX "project_pages_blocks_people_widget_2_locale_idx" ON "project_pages_blocks_people_widget_2" USING btree ("_locale");
  CREATE INDEX "project_pages_blocks_grid_card_2_order_idx" ON "project_pages_blocks_grid_card_2" USING btree ("_order");
  CREATE INDEX "project_pages_blocks_grid_card_2_parent_id_idx" ON "project_pages_blocks_grid_card_2" USING btree ("_parent_id");
  CREATE INDEX "project_pages_blocks_grid_card_2_path_idx" ON "project_pages_blocks_grid_card_2" USING btree ("_path");
  CREATE INDEX "project_pages_blocks_grid_card_2_locale_idx" ON "project_pages_blocks_grid_card_2" USING btree ("_locale");
  CREATE INDEX "project_pages_blocks_grid_card_2_image_image_asset_idx" ON "project_pages_blocks_grid_card_2" USING btree ("image_asset_id");
  CREATE INDEX "project_pages_blocks_grid_agenda_2_order_idx" ON "project_pages_blocks_grid_agenda_2" USING btree ("_order");
  CREATE INDEX "project_pages_blocks_grid_agenda_2_parent_id_idx" ON "project_pages_blocks_grid_agenda_2" USING btree ("_parent_id");
  CREATE INDEX "project_pages_blocks_grid_agenda_2_path_idx" ON "project_pages_blocks_grid_agenda_2" USING btree ("_path");
  CREATE INDEX "project_pages_blocks_grid_agenda_2_locale_idx" ON "project_pages_blocks_grid_agenda_2" USING btree ("_locale");
  CREATE INDEX "project_pages_blocks_grid_agenda_2_agenda_idx" ON "project_pages_blocks_grid_agenda_2" USING btree ("agenda_id");
  CREATE INDEX "project_pages_blocks_grid_news_2_order_idx" ON "project_pages_blocks_grid_news_2" USING btree ("_order");
  CREATE INDEX "project_pages_blocks_grid_news_2_parent_id_idx" ON "project_pages_blocks_grid_news_2" USING btree ("_parent_id");
  CREATE INDEX "project_pages_blocks_grid_news_2_path_idx" ON "project_pages_blocks_grid_news_2" USING btree ("_path");
  CREATE INDEX "project_pages_blocks_grid_news_2_locale_idx" ON "project_pages_blocks_grid_news_2" USING btree ("_locale");
  CREATE INDEX "project_pages_blocks_grid_news_2_news_post_idx" ON "project_pages_blocks_grid_news_2" USING btree ("news_post_id");
  CREATE INDEX "project_pages_blocks_grid_row_2_order_idx" ON "project_pages_blocks_grid_row_2" USING btree ("_order");
  CREATE INDEX "project_pages_blocks_grid_row_2_parent_id_idx" ON "project_pages_blocks_grid_row_2" USING btree ("_parent_id");
  CREATE INDEX "project_pages_blocks_grid_row_2_path_idx" ON "project_pages_blocks_grid_row_2" USING btree ("_path");
  CREATE INDEX "project_pages_blocks_grid_row_2_locale_idx" ON "project_pages_blocks_grid_row_2" USING btree ("_locale");
  CREATE INDEX "project_pages_blocks_grid_row_2_header_image_header_imag_idx" ON "project_pages_blocks_grid_row_2" USING btree ("header_image_asset_id");
  CREATE INDEX "project_pages_blocks_grid_row_2_background_background_sv_idx" ON "project_pages_blocks_grid_row_2" USING btree ("background_svg_pattern_id");
  CREATE INDEX "project_pages_blocks_grid_row_2_background_image_backgro_idx" ON "project_pages_blocks_grid_row_2" USING btree ("background_image_asset_id");
  CREATE INDEX "project_pages_blocks_region_map_2_order_idx" ON "project_pages_blocks_region_map_2" USING btree ("_order");
  CREATE INDEX "project_pages_blocks_region_map_2_parent_id_idx" ON "project_pages_blocks_region_map_2" USING btree ("_parent_id");
  CREATE INDEX "project_pages_blocks_region_map_2_path_idx" ON "project_pages_blocks_region_map_2" USING btree ("_path");
  CREATE INDEX "project_pages_blocks_region_map_2_locale_idx" ON "project_pages_blocks_region_map_2" USING btree ("_locale");
  CREATE INDEX "project_pages_blocks_community_carousel_2_order_idx" ON "project_pages_blocks_community_carousel_2" USING btree ("_order");
  CREATE INDEX "project_pages_blocks_community_carousel_2_parent_id_idx" ON "project_pages_blocks_community_carousel_2" USING btree ("_parent_id");
  CREATE INDEX "project_pages_blocks_community_carousel_2_path_idx" ON "project_pages_blocks_community_carousel_2" USING btree ("_path");
  CREATE INDEX "project_pages_blocks_community_carousel_2_locale_idx" ON "project_pages_blocks_community_carousel_2" USING btree ("_locale");
  CREATE INDEX "project_pages_blocks_atlas_embed_2_order_idx" ON "project_pages_blocks_atlas_embed_2" USING btree ("_order");
  CREATE INDEX "project_pages_blocks_atlas_embed_2_parent_id_idx" ON "project_pages_blocks_atlas_embed_2" USING btree ("_parent_id");
  CREATE INDEX "project_pages_blocks_atlas_embed_2_path_idx" ON "project_pages_blocks_atlas_embed_2" USING btree ("_path");
  CREATE INDEX "project_pages_blocks_atlas_embed_2_locale_idx" ON "project_pages_blocks_atlas_embed_2" USING btree ("_locale");
  CREATE INDEX "project_pages_blocks_cta1_2_links_order_idx" ON "project_pages_blocks_cta1_2_links" USING btree ("_order");
  CREATE INDEX "project_pages_blocks_cta1_2_links_parent_id_idx" ON "project_pages_blocks_cta1_2_links" USING btree ("_parent_id");
  CREATE INDEX "project_pages_blocks_cta1_2_links_locale_idx" ON "project_pages_blocks_cta1_2_links" USING btree ("_locale");
  CREATE INDEX "project_pages_blocks_cta1_2_order_idx" ON "project_pages_blocks_cta1_2" USING btree ("_order");
  CREATE INDEX "project_pages_blocks_cta1_2_parent_id_idx" ON "project_pages_blocks_cta1_2" USING btree ("_parent_id");
  CREATE INDEX "project_pages_blocks_cta1_2_path_idx" ON "project_pages_blocks_cta1_2" USING btree ("_path");
  CREATE INDEX "project_pages_blocks_cta1_2_locale_idx" ON "project_pages_blocks_cta1_2" USING btree ("_locale");
  CREATE INDEX "project_pages_blocks_cta1_2_background_background_svg_pa_idx" ON "project_pages_blocks_cta1_2" USING btree ("background_svg_pattern_id");
  CREATE INDEX "project_pages_blocks_cta1_2_background_image_background__idx" ON "project_pages_blocks_cta1_2" USING btree ("background_image_asset_id");
  CREATE INDEX "project_pages_blocks_submit_story_banner_2_order_idx" ON "project_pages_blocks_submit_story_banner_2" USING btree ("_order");
  CREATE INDEX "project_pages_blocks_submit_story_banner_2_parent_id_idx" ON "project_pages_blocks_submit_story_banner_2" USING btree ("_parent_id");
  CREATE INDEX "project_pages_blocks_submit_story_banner_2_path_idx" ON "project_pages_blocks_submit_story_banner_2" USING btree ("_path");
  CREATE INDEX "project_pages_blocks_submit_story_banner_2_locale_idx" ON "project_pages_blocks_submit_story_banner_2" USING btree ("_locale");
  CREATE INDEX "project_pages_blocks_submit_story_banner_2_illustration__idx" ON "project_pages_blocks_submit_story_banner_2" USING btree ("illustration_asset_id");
  CREATE INDEX "project_pages_blocks_form_newsletter_2_order_idx" ON "project_pages_blocks_form_newsletter_2" USING btree ("_order");
  CREATE INDEX "project_pages_blocks_form_newsletter_2_parent_id_idx" ON "project_pages_blocks_form_newsletter_2" USING btree ("_parent_id");
  CREATE INDEX "project_pages_blocks_form_newsletter_2_path_idx" ON "project_pages_blocks_form_newsletter_2" USING btree ("_path");
  CREATE INDEX "project_pages_blocks_form_newsletter_2_locale_idx" ON "project_pages_blocks_form_newsletter_2" USING btree ("_locale");
  CREATE INDEX "project_pages_blocks_logo_cloud1_2_images_order_idx" ON "project_pages_blocks_logo_cloud1_2_images" USING btree ("_order");
  CREATE INDEX "project_pages_blocks_logo_cloud1_2_images_parent_id_idx" ON "project_pages_blocks_logo_cloud1_2_images" USING btree ("_parent_id");
  CREATE INDEX "project_pages_blocks_logo_cloud1_2_images_locale_idx" ON "project_pages_blocks_logo_cloud1_2_images" USING btree ("_locale");
  CREATE INDEX "project_pages_blocks_logo_cloud1_2_images_asset_idx" ON "project_pages_blocks_logo_cloud1_2_images" USING btree ("asset_id");
  CREATE INDEX "project_pages_blocks_logo_cloud1_2_order_idx" ON "project_pages_blocks_logo_cloud1_2" USING btree ("_order");
  CREATE INDEX "project_pages_blocks_logo_cloud1_2_parent_id_idx" ON "project_pages_blocks_logo_cloud1_2" USING btree ("_parent_id");
  CREATE INDEX "project_pages_blocks_logo_cloud1_2_path_idx" ON "project_pages_blocks_logo_cloud1_2" USING btree ("_path");
  CREATE INDEX "project_pages_blocks_logo_cloud1_2_locale_idx" ON "project_pages_blocks_logo_cloud1_2" USING btree ("_locale");
  CREATE INDEX "project_pages_blocks_carousel2_2_order_idx" ON "project_pages_blocks_carousel2_2" USING btree ("_order");
  CREATE INDEX "project_pages_blocks_carousel2_2_parent_id_idx" ON "project_pages_blocks_carousel2_2" USING btree ("_parent_id");
  CREATE INDEX "project_pages_blocks_carousel2_2_path_idx" ON "project_pages_blocks_carousel2_2" USING btree ("_path");
  CREATE INDEX "project_pages_blocks_carousel2_2_locale_idx" ON "project_pages_blocks_carousel2_2" USING btree ("_locale");
  CREATE INDEX "project_pages__projectpages_pages_order_idx" ON "project_pages" USING btree ("_projectpages_pages_order");
  CREATE INDEX "project_pages_project_idx" ON "project_pages" USING btree ("project_id");
  CREATE INDEX "project_pages_slug_idx" ON "project_pages" USING btree ("slug");
  CREATE INDEX "project_pages_og_image_og_image_asset_idx" ON "project_pages" USING btree ("og_image_asset_id");
  CREATE INDEX "project_pages_updated_at_idx" ON "project_pages" USING btree ("updated_at");
  CREATE INDEX "project_pages_created_at_idx" ON "project_pages" USING btree ("created_at");
  CREATE INDEX "project_pages__status_idx" ON "project_pages" USING btree ("_status");
  CREATE UNIQUE INDEX "project_slug_idx" ON "project_pages" USING btree ("project_id","slug");
  CREATE UNIQUE INDEX "project_pages_locales_locale_parent_id_unique" ON "project_pages_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "project_pages_rels_order_idx" ON "project_pages_rels" USING btree ("order");
  CREATE INDEX "project_pages_rels_parent_idx" ON "project_pages_rels" USING btree ("parent_id");
  CREATE INDEX "project_pages_rels_path_idx" ON "project_pages_rels" USING btree ("path");
  CREATE INDEX "project_pages_rels_locale_idx" ON "project_pages_rels" USING btree ("locale");
  CREATE INDEX "project_pages_rels_case_studies_id_idx" ON "project_pages_rels" USING btree ("case_studies_id","locale");
  CREATE INDEX "project_pages_rels_news_posts_id_idx" ON "project_pages_rels" USING btree ("news_posts_id","locale");
  CREATE INDEX "project_pages_rels_events_id_idx" ON "project_pages_rels" USING btree ("events_id","locale");
  CREATE INDEX "project_pages_rels_lived_experiences_id_idx" ON "project_pages_rels" USING btree ("lived_experiences_id","locale");
  CREATE INDEX "project_pages_rels_research_outputs_id_idx" ON "project_pages_rels" USING btree ("research_outputs_id","locale");
  CREATE INDEX "project_pages_rels_agendas_id_idx" ON "project_pages_rels" USING btree ("agendas_id","locale");
  CREATE INDEX "project_pages_rels_regional_communities_id_idx" ON "project_pages_rels" USING btree ("regional_communities_id","locale");
  CREATE INDEX "project_pages_rels_tags_id_idx" ON "project_pages_rels" USING btree ("tags_id","locale");
  CREATE INDEX "project_pages_rels_organizations_id_idx" ON "project_pages_rels" USING btree ("organizations_id","locale");
  CREATE INDEX "project_pages_rels_testimonials_id_idx" ON "project_pages_rels" USING btree ("testimonials_id","locale");
  CREATE INDEX "_project_pages_v_blocks_hero1_links_order_idx" ON "_project_pages_v_blocks_hero1_links" USING btree ("_order");
  CREATE INDEX "_project_pages_v_blocks_hero1_links_parent_id_idx" ON "_project_pages_v_blocks_hero1_links" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_project_pages_v_blocks_hero1_links_locales_locale_parent_id" ON "_project_pages_v_blocks_hero1_links_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_project_pages_v_blocks_hero1_order_idx" ON "_project_pages_v_blocks_hero1" USING btree ("_order");
  CREATE INDEX "_project_pages_v_blocks_hero1_parent_id_idx" ON "_project_pages_v_blocks_hero1" USING btree ("_parent_id");
  CREATE INDEX "_project_pages_v_blocks_hero1_path_idx" ON "_project_pages_v_blocks_hero1" USING btree ("_path");
  CREATE INDEX "_project_pages_v_blocks_hero1_image_image_asset_idx" ON "_project_pages_v_blocks_hero1" USING btree ("image_asset_id");
  CREATE INDEX "_project_pages_v_blocks_hero1_background_background_svg__idx" ON "_project_pages_v_blocks_hero1" USING btree ("background_svg_pattern_id");
  CREATE INDEX "_project_pages_v_blocks_hero1_background_image_backgroun_idx" ON "_project_pages_v_blocks_hero1" USING btree ("background_image_asset_id");
  CREATE UNIQUE INDEX "_project_pages_v_blocks_hero1_locales_locale_parent_id_uniqu" ON "_project_pages_v_blocks_hero1_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_project_pages_v_blocks_hero2_links_order_idx" ON "_project_pages_v_blocks_hero2_links" USING btree ("_order");
  CREATE INDEX "_project_pages_v_blocks_hero2_links_parent_id_idx" ON "_project_pages_v_blocks_hero2_links" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_project_pages_v_blocks_hero2_links_locales_locale_parent_id" ON "_project_pages_v_blocks_hero2_links_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_project_pages_v_blocks_hero2_order_idx" ON "_project_pages_v_blocks_hero2" USING btree ("_order");
  CREATE INDEX "_project_pages_v_blocks_hero2_parent_id_idx" ON "_project_pages_v_blocks_hero2" USING btree ("_parent_id");
  CREATE INDEX "_project_pages_v_blocks_hero2_path_idx" ON "_project_pages_v_blocks_hero2" USING btree ("_path");
  CREATE INDEX "_project_pages_v_blocks_hero2_background_background_svg__idx" ON "_project_pages_v_blocks_hero2" USING btree ("background_svg_pattern_id");
  CREATE INDEX "_project_pages_v_blocks_hero2_background_image_backgroun_idx" ON "_project_pages_v_blocks_hero2" USING btree ("background_image_asset_id");
  CREATE UNIQUE INDEX "_project_pages_v_blocks_hero2_locales_locale_parent_id_uniqu" ON "_project_pages_v_blocks_hero2_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_project_pages_v_blocks_section_header_order_idx" ON "_project_pages_v_blocks_section_header" USING btree ("_order");
  CREATE INDEX "_project_pages_v_blocks_section_header_parent_id_idx" ON "_project_pages_v_blocks_section_header" USING btree ("_parent_id");
  CREATE INDEX "_project_pages_v_blocks_section_header_path_idx" ON "_project_pages_v_blocks_section_header" USING btree ("_path");
  CREATE UNIQUE INDEX "_project_pages_v_blocks_section_header_locales_locale_parent" ON "_project_pages_v_blocks_section_header_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_project_pages_v_blocks_split_content_order_idx" ON "_project_pages_v_blocks_split_content" USING btree ("_order");
  CREATE INDEX "_project_pages_v_blocks_split_content_parent_id_idx" ON "_project_pages_v_blocks_split_content" USING btree ("_parent_id");
  CREATE INDEX "_project_pages_v_blocks_split_content_path_idx" ON "_project_pages_v_blocks_split_content" USING btree ("_path");
  CREATE UNIQUE INDEX "_project_pages_v_blocks_split_content_locales_locale_parent_" ON "_project_pages_v_blocks_split_content_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_project_pages_v_blocks_split_image_order_idx" ON "_project_pages_v_blocks_split_image" USING btree ("_order");
  CREATE INDEX "_project_pages_v_blocks_split_image_parent_id_idx" ON "_project_pages_v_blocks_split_image" USING btree ("_parent_id");
  CREATE INDEX "_project_pages_v_blocks_split_image_path_idx" ON "_project_pages_v_blocks_split_image" USING btree ("_path");
  CREATE INDEX "_project_pages_v_blocks_split_image_image_image_asset_idx" ON "_project_pages_v_blocks_split_image" USING btree ("image_asset_id");
  CREATE UNIQUE INDEX "_project_pages_v_blocks_split_image_locales_locale_parent_id" ON "_project_pages_v_blocks_split_image_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_project_pages_v_blocks_split_row_order_idx" ON "_project_pages_v_blocks_split_row" USING btree ("_order");
  CREATE INDEX "_project_pages_v_blocks_split_row_parent_id_idx" ON "_project_pages_v_blocks_split_row" USING btree ("_parent_id");
  CREATE INDEX "_project_pages_v_blocks_split_row_path_idx" ON "_project_pages_v_blocks_split_row" USING btree ("_path");
  CREATE INDEX "_project_pages_v_blocks_text_section_order_idx" ON "_project_pages_v_blocks_text_section" USING btree ("_order");
  CREATE INDEX "_project_pages_v_blocks_text_section_parent_id_idx" ON "_project_pages_v_blocks_text_section" USING btree ("_parent_id");
  CREATE INDEX "_project_pages_v_blocks_text_section_path_idx" ON "_project_pages_v_blocks_text_section" USING btree ("_path");
  CREATE UNIQUE INDEX "_project_pages_v_blocks_text_section_locales_locale_parent_i" ON "_project_pages_v_blocks_text_section_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_project_pages_v_blocks_pictures_items_order_idx" ON "_project_pages_v_blocks_pictures_items" USING btree ("_order");
  CREATE INDEX "_project_pages_v_blocks_pictures_items_parent_id_idx" ON "_project_pages_v_blocks_pictures_items" USING btree ("_parent_id");
  CREATE INDEX "_project_pages_v_blocks_pictures_items_image_idx" ON "_project_pages_v_blocks_pictures_items" USING btree ("image_id");
  CREATE UNIQUE INDEX "_project_pages_v_blocks_pictures_items_locales_locale_parent" ON "_project_pages_v_blocks_pictures_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_project_pages_v_blocks_pictures_order_idx" ON "_project_pages_v_blocks_pictures" USING btree ("_order");
  CREATE INDEX "_project_pages_v_blocks_pictures_parent_id_idx" ON "_project_pages_v_blocks_pictures" USING btree ("_parent_id");
  CREATE INDEX "_project_pages_v_blocks_pictures_path_idx" ON "_project_pages_v_blocks_pictures" USING btree ("_path");
  CREATE UNIQUE INDEX "_project_pages_v_blocks_pictures_locales_locale_parent_id_un" ON "_project_pages_v_blocks_pictures_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_project_pages_v_blocks_carousel1_images_order_idx" ON "_project_pages_v_blocks_carousel1_images" USING btree ("_order");
  CREATE INDEX "_project_pages_v_blocks_carousel1_images_parent_id_idx" ON "_project_pages_v_blocks_carousel1_images" USING btree ("_parent_id");
  CREATE INDEX "_project_pages_v_blocks_carousel1_images_asset_idx" ON "_project_pages_v_blocks_carousel1_images" USING btree ("asset_id");
  CREATE UNIQUE INDEX "_project_pages_v_blocks_carousel1_images_locales_locale_pare" ON "_project_pages_v_blocks_carousel1_images_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_project_pages_v_blocks_carousel1_order_idx" ON "_project_pages_v_blocks_carousel1" USING btree ("_order");
  CREATE INDEX "_project_pages_v_blocks_carousel1_parent_id_idx" ON "_project_pages_v_blocks_carousel1" USING btree ("_parent_id");
  CREATE INDEX "_project_pages_v_blocks_carousel1_path_idx" ON "_project_pages_v_blocks_carousel1" USING btree ("_path");
  CREATE INDEX "_project_pages_v_blocks_carousel1_background_background__idx" ON "_project_pages_v_blocks_carousel1" USING btree ("background_svg_pattern_id");
  CREATE INDEX "_project_pages_v_blocks_carousel1_background_image_backg_idx" ON "_project_pages_v_blocks_carousel1" USING btree ("background_image_asset_id");
  CREATE UNIQUE INDEX "_project_pages_v_blocks_carousel1_locales_locale_parent_id_u" ON "_project_pages_v_blocks_carousel1_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_project_pages_v_blocks_timeline_row_timelines_order_idx" ON "_project_pages_v_blocks_timeline_row_timelines" USING btree ("_order");
  CREATE INDEX "_project_pages_v_blocks_timeline_row_timelines_parent_id_idx" ON "_project_pages_v_blocks_timeline_row_timelines" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_project_pages_v_blocks_timeline_row_timelines_locales_local" ON "_project_pages_v_blocks_timeline_row_timelines_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_project_pages_v_blocks_timeline_row_order_idx" ON "_project_pages_v_blocks_timeline_row" USING btree ("_order");
  CREATE INDEX "_project_pages_v_blocks_timeline_row_parent_id_idx" ON "_project_pages_v_blocks_timeline_row" USING btree ("_parent_id");
  CREATE INDEX "_project_pages_v_blocks_timeline_row_path_idx" ON "_project_pages_v_blocks_timeline_row" USING btree ("_path");
  CREATE INDEX "_project_pages_v_blocks_faqs_faqs_order_idx" ON "_project_pages_v_blocks_faqs_faqs" USING btree ("_order");
  CREATE INDEX "_project_pages_v_blocks_faqs_faqs_parent_id_idx" ON "_project_pages_v_blocks_faqs_faqs" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_project_pages_v_blocks_faqs_faqs_locales_locale_parent_id_u" ON "_project_pages_v_blocks_faqs_faqs_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_project_pages_v_blocks_faqs_order_idx" ON "_project_pages_v_blocks_faqs" USING btree ("_order");
  CREATE INDEX "_project_pages_v_blocks_faqs_parent_id_idx" ON "_project_pages_v_blocks_faqs" USING btree ("_parent_id");
  CREATE INDEX "_project_pages_v_blocks_faqs_path_idx" ON "_project_pages_v_blocks_faqs" USING btree ("_path");
  CREATE INDEX "_project_pages_v_blocks_content_feed_kinds_order_idx" ON "_project_pages_v_blocks_content_feed_kinds" USING btree ("order");
  CREATE INDEX "_project_pages_v_blocks_content_feed_kinds_parent_idx" ON "_project_pages_v_blocks_content_feed_kinds" USING btree ("parent_id");
  CREATE INDEX "_project_pages_v_blocks_content_feed_filters_regions_order_idx" ON "_project_pages_v_blocks_content_feed_filters_regions" USING btree ("order");
  CREATE INDEX "_project_pages_v_blocks_content_feed_filters_regions_parent_idx" ON "_project_pages_v_blocks_content_feed_filters_regions" USING btree ("parent_id");
  CREATE INDEX "_project_pages_v_blocks_content_feed_order_idx" ON "_project_pages_v_blocks_content_feed" USING btree ("_order");
  CREATE INDEX "_project_pages_v_blocks_content_feed_parent_id_idx" ON "_project_pages_v_blocks_content_feed" USING btree ("_parent_id");
  CREATE INDEX "_project_pages_v_blocks_content_feed_path_idx" ON "_project_pages_v_blocks_content_feed" USING btree ("_path");
  CREATE UNIQUE INDEX "_project_pages_v_blocks_content_feed_locales_locale_parent_i" ON "_project_pages_v_blocks_content_feed_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_project_pages_v_blocks_key_figures_items_order_idx" ON "_project_pages_v_blocks_key_figures_items" USING btree ("_order");
  CREATE INDEX "_project_pages_v_blocks_key_figures_items_parent_id_idx" ON "_project_pages_v_blocks_key_figures_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_project_pages_v_blocks_key_figures_items_locales_locale_par" ON "_project_pages_v_blocks_key_figures_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_project_pages_v_blocks_key_figures_order_idx" ON "_project_pages_v_blocks_key_figures" USING btree ("_order");
  CREATE INDEX "_project_pages_v_blocks_key_figures_parent_id_idx" ON "_project_pages_v_blocks_key_figures" USING btree ("_parent_id");
  CREATE INDEX "_project_pages_v_blocks_key_figures_path_idx" ON "_project_pages_v_blocks_key_figures" USING btree ("_path");
  CREATE UNIQUE INDEX "_project_pages_v_blocks_key_figures_locales_locale_parent_id" ON "_project_pages_v_blocks_key_figures_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_project_pages_v_blocks_chart_annotations_order_idx" ON "_project_pages_v_blocks_chart_annotations" USING btree ("_order");
  CREATE INDEX "_project_pages_v_blocks_chart_annotations_parent_id_idx" ON "_project_pages_v_blocks_chart_annotations" USING btree ("_parent_id");
  CREATE INDEX "_project_pages_v_blocks_chart_order_idx" ON "_project_pages_v_blocks_chart" USING btree ("_order");
  CREATE INDEX "_project_pages_v_blocks_chart_parent_id_idx" ON "_project_pages_v_blocks_chart" USING btree ("_parent_id");
  CREATE INDEX "_project_pages_v_blocks_chart_path_idx" ON "_project_pages_v_blocks_chart" USING btree ("_path");
  CREATE UNIQUE INDEX "_project_pages_v_blocks_chart_locales_locale_parent_id_uniqu" ON "_project_pages_v_blocks_chart_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_project_pages_v_blocks_data_table_order_idx" ON "_project_pages_v_blocks_data_table" USING btree ("_order");
  CREATE INDEX "_project_pages_v_blocks_data_table_parent_id_idx" ON "_project_pages_v_blocks_data_table" USING btree ("_parent_id");
  CREATE INDEX "_project_pages_v_blocks_data_table_path_idx" ON "_project_pages_v_blocks_data_table" USING btree ("_path");
  CREATE UNIQUE INDEX "_project_pages_v_blocks_data_table_locales_locale_parent_id_" ON "_project_pages_v_blocks_data_table_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_project_pages_v_blocks_events_calendar_order_idx" ON "_project_pages_v_blocks_events_calendar" USING btree ("_order");
  CREATE INDEX "_project_pages_v_blocks_events_calendar_parent_id_idx" ON "_project_pages_v_blocks_events_calendar" USING btree ("_parent_id");
  CREATE INDEX "_project_pages_v_blocks_events_calendar_path_idx" ON "_project_pages_v_blocks_events_calendar" USING btree ("_path");
  CREATE UNIQUE INDEX "_project_pages_v_blocks_events_calendar_locales_locale_paren" ON "_project_pages_v_blocks_events_calendar_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_project_pages_v_blocks_people_widget_order_idx" ON "_project_pages_v_blocks_people_widget" USING btree ("_order");
  CREATE INDEX "_project_pages_v_blocks_people_widget_parent_id_idx" ON "_project_pages_v_blocks_people_widget" USING btree ("_parent_id");
  CREATE INDEX "_project_pages_v_blocks_people_widget_path_idx" ON "_project_pages_v_blocks_people_widget" USING btree ("_path");
  CREATE UNIQUE INDEX "_project_pages_v_blocks_people_widget_locales_locale_parent_" ON "_project_pages_v_blocks_people_widget_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_project_pages_v_blocks_grid_card_order_idx" ON "_project_pages_v_blocks_grid_card" USING btree ("_order");
  CREATE INDEX "_project_pages_v_blocks_grid_card_parent_id_idx" ON "_project_pages_v_blocks_grid_card" USING btree ("_parent_id");
  CREATE INDEX "_project_pages_v_blocks_grid_card_path_idx" ON "_project_pages_v_blocks_grid_card" USING btree ("_path");
  CREATE INDEX "_project_pages_v_blocks_grid_card_image_image_asset_idx" ON "_project_pages_v_blocks_grid_card" USING btree ("image_asset_id");
  CREATE UNIQUE INDEX "_project_pages_v_blocks_grid_card_locales_locale_parent_id_u" ON "_project_pages_v_blocks_grid_card_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_project_pages_v_blocks_grid_agenda_order_idx" ON "_project_pages_v_blocks_grid_agenda" USING btree ("_order");
  CREATE INDEX "_project_pages_v_blocks_grid_agenda_parent_id_idx" ON "_project_pages_v_blocks_grid_agenda" USING btree ("_parent_id");
  CREATE INDEX "_project_pages_v_blocks_grid_agenda_path_idx" ON "_project_pages_v_blocks_grid_agenda" USING btree ("_path");
  CREATE INDEX "_project_pages_v_blocks_grid_agenda_agenda_idx" ON "_project_pages_v_blocks_grid_agenda" USING btree ("agenda_id");
  CREATE INDEX "_project_pages_v_blocks_grid_news_order_idx" ON "_project_pages_v_blocks_grid_news" USING btree ("_order");
  CREATE INDEX "_project_pages_v_blocks_grid_news_parent_id_idx" ON "_project_pages_v_blocks_grid_news" USING btree ("_parent_id");
  CREATE INDEX "_project_pages_v_blocks_grid_news_path_idx" ON "_project_pages_v_blocks_grid_news" USING btree ("_path");
  CREATE INDEX "_project_pages_v_blocks_grid_news_news_post_idx" ON "_project_pages_v_blocks_grid_news" USING btree ("news_post_id");
  CREATE UNIQUE INDEX "_project_pages_v_blocks_grid_news_locales_locale_parent_id_u" ON "_project_pages_v_blocks_grid_news_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_project_pages_v_blocks_grid_row_order_idx" ON "_project_pages_v_blocks_grid_row" USING btree ("_order");
  CREATE INDEX "_project_pages_v_blocks_grid_row_parent_id_idx" ON "_project_pages_v_blocks_grid_row" USING btree ("_parent_id");
  CREATE INDEX "_project_pages_v_blocks_grid_row_path_idx" ON "_project_pages_v_blocks_grid_row" USING btree ("_path");
  CREATE INDEX "_project_pages_v_blocks_grid_row_header_image_header_ima_idx" ON "_project_pages_v_blocks_grid_row" USING btree ("header_image_asset_id");
  CREATE INDEX "_project_pages_v_blocks_grid_row_background_background_s_idx" ON "_project_pages_v_blocks_grid_row" USING btree ("background_svg_pattern_id");
  CREATE INDEX "_project_pages_v_blocks_grid_row_background_image_backgr_idx" ON "_project_pages_v_blocks_grid_row" USING btree ("background_image_asset_id");
  CREATE UNIQUE INDEX "_project_pages_v_blocks_grid_row_locales_locale_parent_id_un" ON "_project_pages_v_blocks_grid_row_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_project_pages_v_blocks_region_map_order_idx" ON "_project_pages_v_blocks_region_map" USING btree ("_order");
  CREATE INDEX "_project_pages_v_blocks_region_map_parent_id_idx" ON "_project_pages_v_blocks_region_map" USING btree ("_parent_id");
  CREATE INDEX "_project_pages_v_blocks_region_map_path_idx" ON "_project_pages_v_blocks_region_map" USING btree ("_path");
  CREATE UNIQUE INDEX "_project_pages_v_blocks_region_map_locales_locale_parent_id_" ON "_project_pages_v_blocks_region_map_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_project_pages_v_blocks_community_carousel_order_idx" ON "_project_pages_v_blocks_community_carousel" USING btree ("_order");
  CREATE INDEX "_project_pages_v_blocks_community_carousel_parent_id_idx" ON "_project_pages_v_blocks_community_carousel" USING btree ("_parent_id");
  CREATE INDEX "_project_pages_v_blocks_community_carousel_path_idx" ON "_project_pages_v_blocks_community_carousel" USING btree ("_path");
  CREATE UNIQUE INDEX "_project_pages_v_blocks_community_carousel_locales_locale_pa" ON "_project_pages_v_blocks_community_carousel_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_project_pages_v_blocks_atlas_embed_order_idx" ON "_project_pages_v_blocks_atlas_embed" USING btree ("_order");
  CREATE INDEX "_project_pages_v_blocks_atlas_embed_parent_id_idx" ON "_project_pages_v_blocks_atlas_embed" USING btree ("_parent_id");
  CREATE INDEX "_project_pages_v_blocks_atlas_embed_path_idx" ON "_project_pages_v_blocks_atlas_embed" USING btree ("_path");
  CREATE INDEX "_project_pages_v_blocks_cta1_links_order_idx" ON "_project_pages_v_blocks_cta1_links" USING btree ("_order");
  CREATE INDEX "_project_pages_v_blocks_cta1_links_parent_id_idx" ON "_project_pages_v_blocks_cta1_links" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_project_pages_v_blocks_cta1_links_locales_locale_parent_id_" ON "_project_pages_v_blocks_cta1_links_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_project_pages_v_blocks_cta1_order_idx" ON "_project_pages_v_blocks_cta1" USING btree ("_order");
  CREATE INDEX "_project_pages_v_blocks_cta1_parent_id_idx" ON "_project_pages_v_blocks_cta1" USING btree ("_parent_id");
  CREATE INDEX "_project_pages_v_blocks_cta1_path_idx" ON "_project_pages_v_blocks_cta1" USING btree ("_path");
  CREATE INDEX "_project_pages_v_blocks_cta1_background_background_svg_p_idx" ON "_project_pages_v_blocks_cta1" USING btree ("background_svg_pattern_id");
  CREATE INDEX "_project_pages_v_blocks_cta1_background_image_background_idx" ON "_project_pages_v_blocks_cta1" USING btree ("background_image_asset_id");
  CREATE UNIQUE INDEX "_project_pages_v_blocks_cta1_locales_locale_parent_id_unique" ON "_project_pages_v_blocks_cta1_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_project_pages_v_blocks_submit_story_banner_order_idx" ON "_project_pages_v_blocks_submit_story_banner" USING btree ("_order");
  CREATE INDEX "_project_pages_v_blocks_submit_story_banner_parent_id_idx" ON "_project_pages_v_blocks_submit_story_banner" USING btree ("_parent_id");
  CREATE INDEX "_project_pages_v_blocks_submit_story_banner_path_idx" ON "_project_pages_v_blocks_submit_story_banner" USING btree ("_path");
  CREATE INDEX "_project_pages_v_blocks_submit_story_banner_illustration_idx" ON "_project_pages_v_blocks_submit_story_banner" USING btree ("illustration_asset_id");
  CREATE UNIQUE INDEX "_project_pages_v_blocks_submit_story_banner_locales_locale_p" ON "_project_pages_v_blocks_submit_story_banner_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_project_pages_v_blocks_form_newsletter_order_idx" ON "_project_pages_v_blocks_form_newsletter" USING btree ("_order");
  CREATE INDEX "_project_pages_v_blocks_form_newsletter_parent_id_idx" ON "_project_pages_v_blocks_form_newsletter" USING btree ("_parent_id");
  CREATE INDEX "_project_pages_v_blocks_form_newsletter_path_idx" ON "_project_pages_v_blocks_form_newsletter" USING btree ("_path");
  CREATE UNIQUE INDEX "_project_pages_v_blocks_form_newsletter_locales_locale_paren" ON "_project_pages_v_blocks_form_newsletter_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_project_pages_v_blocks_logo_cloud1_images_order_idx" ON "_project_pages_v_blocks_logo_cloud1_images" USING btree ("_order");
  CREATE INDEX "_project_pages_v_blocks_logo_cloud1_images_parent_id_idx" ON "_project_pages_v_blocks_logo_cloud1_images" USING btree ("_parent_id");
  CREATE INDEX "_project_pages_v_blocks_logo_cloud1_images_asset_idx" ON "_project_pages_v_blocks_logo_cloud1_images" USING btree ("asset_id");
  CREATE UNIQUE INDEX "_project_pages_v_blocks_logo_cloud1_images_locales_locale_pa" ON "_project_pages_v_blocks_logo_cloud1_images_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_project_pages_v_blocks_logo_cloud1_order_idx" ON "_project_pages_v_blocks_logo_cloud1" USING btree ("_order");
  CREATE INDEX "_project_pages_v_blocks_logo_cloud1_parent_id_idx" ON "_project_pages_v_blocks_logo_cloud1" USING btree ("_parent_id");
  CREATE INDEX "_project_pages_v_blocks_logo_cloud1_path_idx" ON "_project_pages_v_blocks_logo_cloud1" USING btree ("_path");
  CREATE UNIQUE INDEX "_project_pages_v_blocks_logo_cloud1_locales_locale_parent_id" ON "_project_pages_v_blocks_logo_cloud1_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_project_pages_v_blocks_carousel2_order_idx" ON "_project_pages_v_blocks_carousel2" USING btree ("_order");
  CREATE INDEX "_project_pages_v_blocks_carousel2_parent_id_idx" ON "_project_pages_v_blocks_carousel2" USING btree ("_parent_id");
  CREATE INDEX "_project_pages_v_blocks_carousel2_path_idx" ON "_project_pages_v_blocks_carousel2" USING btree ("_path");
  CREATE UNIQUE INDEX "_project_pages_v_blocks_carousel2_locales_locale_parent_id_u" ON "_project_pages_v_blocks_carousel2_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_project_pages_v_blocks_hero1_2_links_order_idx" ON "_project_pages_v_blocks_hero1_2_links" USING btree ("_order");
  CREATE INDEX "_project_pages_v_blocks_hero1_2_links_parent_id_idx" ON "_project_pages_v_blocks_hero1_2_links" USING btree ("_parent_id");
  CREATE INDEX "_project_pages_v_blocks_hero1_2_links_locale_idx" ON "_project_pages_v_blocks_hero1_2_links" USING btree ("_locale");
  CREATE INDEX "_project_pages_v_blocks_hero1_2_order_idx" ON "_project_pages_v_blocks_hero1_2" USING btree ("_order");
  CREATE INDEX "_project_pages_v_blocks_hero1_2_parent_id_idx" ON "_project_pages_v_blocks_hero1_2" USING btree ("_parent_id");
  CREATE INDEX "_project_pages_v_blocks_hero1_2_path_idx" ON "_project_pages_v_blocks_hero1_2" USING btree ("_path");
  CREATE INDEX "_project_pages_v_blocks_hero1_2_locale_idx" ON "_project_pages_v_blocks_hero1_2" USING btree ("_locale");
  CREATE INDEX "_project_pages_v_blocks_hero1_2_image_image_asset_idx" ON "_project_pages_v_blocks_hero1_2" USING btree ("image_asset_id");
  CREATE INDEX "_project_pages_v_blocks_hero1_2_background_background_sv_idx" ON "_project_pages_v_blocks_hero1_2" USING btree ("background_svg_pattern_id");
  CREATE INDEX "_project_pages_v_blocks_hero1_2_background_image_backgro_idx" ON "_project_pages_v_blocks_hero1_2" USING btree ("background_image_asset_id");
  CREATE INDEX "_project_pages_v_blocks_hero2_2_links_order_idx" ON "_project_pages_v_blocks_hero2_2_links" USING btree ("_order");
  CREATE INDEX "_project_pages_v_blocks_hero2_2_links_parent_id_idx" ON "_project_pages_v_blocks_hero2_2_links" USING btree ("_parent_id");
  CREATE INDEX "_project_pages_v_blocks_hero2_2_links_locale_idx" ON "_project_pages_v_blocks_hero2_2_links" USING btree ("_locale");
  CREATE INDEX "_project_pages_v_blocks_hero2_2_order_idx" ON "_project_pages_v_blocks_hero2_2" USING btree ("_order");
  CREATE INDEX "_project_pages_v_blocks_hero2_2_parent_id_idx" ON "_project_pages_v_blocks_hero2_2" USING btree ("_parent_id");
  CREATE INDEX "_project_pages_v_blocks_hero2_2_path_idx" ON "_project_pages_v_blocks_hero2_2" USING btree ("_path");
  CREATE INDEX "_project_pages_v_blocks_hero2_2_locale_idx" ON "_project_pages_v_blocks_hero2_2" USING btree ("_locale");
  CREATE INDEX "_project_pages_v_blocks_hero2_2_background_background_sv_idx" ON "_project_pages_v_blocks_hero2_2" USING btree ("background_svg_pattern_id");
  CREATE INDEX "_project_pages_v_blocks_hero2_2_background_image_backgro_idx" ON "_project_pages_v_blocks_hero2_2" USING btree ("background_image_asset_id");
  CREATE INDEX "_project_pages_v_blocks_section_header_2_order_idx" ON "_project_pages_v_blocks_section_header_2" USING btree ("_order");
  CREATE INDEX "_project_pages_v_blocks_section_header_2_parent_id_idx" ON "_project_pages_v_blocks_section_header_2" USING btree ("_parent_id");
  CREATE INDEX "_project_pages_v_blocks_section_header_2_path_idx" ON "_project_pages_v_blocks_section_header_2" USING btree ("_path");
  CREATE INDEX "_project_pages_v_blocks_section_header_2_locale_idx" ON "_project_pages_v_blocks_section_header_2" USING btree ("_locale");
  CREATE INDEX "_project_pages_v_blocks_split_content_2_order_idx" ON "_project_pages_v_blocks_split_content_2" USING btree ("_order");
  CREATE INDEX "_project_pages_v_blocks_split_content_2_parent_id_idx" ON "_project_pages_v_blocks_split_content_2" USING btree ("_parent_id");
  CREATE INDEX "_project_pages_v_blocks_split_content_2_path_idx" ON "_project_pages_v_blocks_split_content_2" USING btree ("_path");
  CREATE INDEX "_project_pages_v_blocks_split_content_2_locale_idx" ON "_project_pages_v_blocks_split_content_2" USING btree ("_locale");
  CREATE INDEX "_project_pages_v_blocks_split_image_2_order_idx" ON "_project_pages_v_blocks_split_image_2" USING btree ("_order");
  CREATE INDEX "_project_pages_v_blocks_split_image_2_parent_id_idx" ON "_project_pages_v_blocks_split_image_2" USING btree ("_parent_id");
  CREATE INDEX "_project_pages_v_blocks_split_image_2_path_idx" ON "_project_pages_v_blocks_split_image_2" USING btree ("_path");
  CREATE INDEX "_project_pages_v_blocks_split_image_2_locale_idx" ON "_project_pages_v_blocks_split_image_2" USING btree ("_locale");
  CREATE INDEX "_project_pages_v_blocks_split_image_2_image_image_asset_idx" ON "_project_pages_v_blocks_split_image_2" USING btree ("image_asset_id");
  CREATE INDEX "_project_pages_v_blocks_split_row_2_order_idx" ON "_project_pages_v_blocks_split_row_2" USING btree ("_order");
  CREATE INDEX "_project_pages_v_blocks_split_row_2_parent_id_idx" ON "_project_pages_v_blocks_split_row_2" USING btree ("_parent_id");
  CREATE INDEX "_project_pages_v_blocks_split_row_2_path_idx" ON "_project_pages_v_blocks_split_row_2" USING btree ("_path");
  CREATE INDEX "_project_pages_v_blocks_split_row_2_locale_idx" ON "_project_pages_v_blocks_split_row_2" USING btree ("_locale");
  CREATE INDEX "_project_pages_v_blocks_text_section_2_order_idx" ON "_project_pages_v_blocks_text_section_2" USING btree ("_order");
  CREATE INDEX "_project_pages_v_blocks_text_section_2_parent_id_idx" ON "_project_pages_v_blocks_text_section_2" USING btree ("_parent_id");
  CREATE INDEX "_project_pages_v_blocks_text_section_2_path_idx" ON "_project_pages_v_blocks_text_section_2" USING btree ("_path");
  CREATE INDEX "_project_pages_v_blocks_text_section_2_locale_idx" ON "_project_pages_v_blocks_text_section_2" USING btree ("_locale");
  CREATE INDEX "_project_pages_v_blocks_pictures_2_items_order_idx" ON "_project_pages_v_blocks_pictures_2_items" USING btree ("_order");
  CREATE INDEX "_project_pages_v_blocks_pictures_2_items_parent_id_idx" ON "_project_pages_v_blocks_pictures_2_items" USING btree ("_parent_id");
  CREATE INDEX "_project_pages_v_blocks_pictures_2_items_locale_idx" ON "_project_pages_v_blocks_pictures_2_items" USING btree ("_locale");
  CREATE INDEX "_project_pages_v_blocks_pictures_2_items_image_idx" ON "_project_pages_v_blocks_pictures_2_items" USING btree ("image_id");
  CREATE INDEX "_project_pages_v_blocks_pictures_2_order_idx" ON "_project_pages_v_blocks_pictures_2" USING btree ("_order");
  CREATE INDEX "_project_pages_v_blocks_pictures_2_parent_id_idx" ON "_project_pages_v_blocks_pictures_2" USING btree ("_parent_id");
  CREATE INDEX "_project_pages_v_blocks_pictures_2_path_idx" ON "_project_pages_v_blocks_pictures_2" USING btree ("_path");
  CREATE INDEX "_project_pages_v_blocks_pictures_2_locale_idx" ON "_project_pages_v_blocks_pictures_2" USING btree ("_locale");
  CREATE INDEX "_project_pages_v_blocks_carousel1_2_images_order_idx" ON "_project_pages_v_blocks_carousel1_2_images" USING btree ("_order");
  CREATE INDEX "_project_pages_v_blocks_carousel1_2_images_parent_id_idx" ON "_project_pages_v_blocks_carousel1_2_images" USING btree ("_parent_id");
  CREATE INDEX "_project_pages_v_blocks_carousel1_2_images_locale_idx" ON "_project_pages_v_blocks_carousel1_2_images" USING btree ("_locale");
  CREATE INDEX "_project_pages_v_blocks_carousel1_2_images_asset_idx" ON "_project_pages_v_blocks_carousel1_2_images" USING btree ("asset_id");
  CREATE INDEX "_project_pages_v_blocks_carousel1_2_order_idx" ON "_project_pages_v_blocks_carousel1_2" USING btree ("_order");
  CREATE INDEX "_project_pages_v_blocks_carousel1_2_parent_id_idx" ON "_project_pages_v_blocks_carousel1_2" USING btree ("_parent_id");
  CREATE INDEX "_project_pages_v_blocks_carousel1_2_path_idx" ON "_project_pages_v_blocks_carousel1_2" USING btree ("_path");
  CREATE INDEX "_project_pages_v_blocks_carousel1_2_locale_idx" ON "_project_pages_v_blocks_carousel1_2" USING btree ("_locale");
  CREATE INDEX "_project_pages_v_blocks_carousel1_2_background_backgroun_idx" ON "_project_pages_v_blocks_carousel1_2" USING btree ("background_svg_pattern_id");
  CREATE INDEX "_project_pages_v_blocks_carousel1_2_background_image_bac_idx" ON "_project_pages_v_blocks_carousel1_2" USING btree ("background_image_asset_id");
  CREATE INDEX "_project_pages_v_blocks_timeline_row_2_timelines_order_idx" ON "_project_pages_v_blocks_timeline_row_2_timelines" USING btree ("_order");
  CREATE INDEX "_project_pages_v_blocks_timeline_row_2_timelines_parent_id_idx" ON "_project_pages_v_blocks_timeline_row_2_timelines" USING btree ("_parent_id");
  CREATE INDEX "_project_pages_v_blocks_timeline_row_2_timelines_locale_idx" ON "_project_pages_v_blocks_timeline_row_2_timelines" USING btree ("_locale");
  CREATE INDEX "_project_pages_v_blocks_timeline_row_2_order_idx" ON "_project_pages_v_blocks_timeline_row_2" USING btree ("_order");
  CREATE INDEX "_project_pages_v_blocks_timeline_row_2_parent_id_idx" ON "_project_pages_v_blocks_timeline_row_2" USING btree ("_parent_id");
  CREATE INDEX "_project_pages_v_blocks_timeline_row_2_path_idx" ON "_project_pages_v_blocks_timeline_row_2" USING btree ("_path");
  CREATE INDEX "_project_pages_v_blocks_timeline_row_2_locale_idx" ON "_project_pages_v_blocks_timeline_row_2" USING btree ("_locale");
  CREATE INDEX "_project_pages_v_blocks_faqs_2_faqs_order_idx" ON "_project_pages_v_blocks_faqs_2_faqs" USING btree ("_order");
  CREATE INDEX "_project_pages_v_blocks_faqs_2_faqs_parent_id_idx" ON "_project_pages_v_blocks_faqs_2_faqs" USING btree ("_parent_id");
  CREATE INDEX "_project_pages_v_blocks_faqs_2_faqs_locale_idx" ON "_project_pages_v_blocks_faqs_2_faqs" USING btree ("_locale");
  CREATE INDEX "_project_pages_v_blocks_faqs_2_order_idx" ON "_project_pages_v_blocks_faqs_2" USING btree ("_order");
  CREATE INDEX "_project_pages_v_blocks_faqs_2_parent_id_idx" ON "_project_pages_v_blocks_faqs_2" USING btree ("_parent_id");
  CREATE INDEX "_project_pages_v_blocks_faqs_2_path_idx" ON "_project_pages_v_blocks_faqs_2" USING btree ("_path");
  CREATE INDEX "_project_pages_v_blocks_faqs_2_locale_idx" ON "_project_pages_v_blocks_faqs_2" USING btree ("_locale");
  CREATE INDEX "_project_pages_v_blocks_content_feed_2_kinds_order_idx" ON "_project_pages_v_blocks_content_feed_2_kinds" USING btree ("order");
  CREATE INDEX "_project_pages_v_blocks_content_feed_2_kinds_parent_idx" ON "_project_pages_v_blocks_content_feed_2_kinds" USING btree ("parent_id");
  CREATE INDEX "_project_pages_v_blocks_content_feed_2_kinds_locale_idx" ON "_project_pages_v_blocks_content_feed_2_kinds" USING btree ("locale");
  CREATE INDEX "_project_pages_v_blocks_content_feed_2_filters_regions_order_idx" ON "_project_pages_v_blocks_content_feed_2_filters_regions" USING btree ("order");
  CREATE INDEX "_project_pages_v_blocks_content_feed_2_filters_regions_parent_idx" ON "_project_pages_v_blocks_content_feed_2_filters_regions" USING btree ("parent_id");
  CREATE INDEX "_project_pages_v_blocks_content_feed_2_filters_regions_locale_idx" ON "_project_pages_v_blocks_content_feed_2_filters_regions" USING btree ("locale");
  CREATE INDEX "_project_pages_v_blocks_content_feed_2_order_idx" ON "_project_pages_v_blocks_content_feed_2" USING btree ("_order");
  CREATE INDEX "_project_pages_v_blocks_content_feed_2_parent_id_idx" ON "_project_pages_v_blocks_content_feed_2" USING btree ("_parent_id");
  CREATE INDEX "_project_pages_v_blocks_content_feed_2_path_idx" ON "_project_pages_v_blocks_content_feed_2" USING btree ("_path");
  CREATE INDEX "_project_pages_v_blocks_content_feed_2_locale_idx" ON "_project_pages_v_blocks_content_feed_2" USING btree ("_locale");
  CREATE INDEX "_project_pages_v_blocks_key_figures_2_items_order_idx" ON "_project_pages_v_blocks_key_figures_2_items" USING btree ("_order");
  CREATE INDEX "_project_pages_v_blocks_key_figures_2_items_parent_id_idx" ON "_project_pages_v_blocks_key_figures_2_items" USING btree ("_parent_id");
  CREATE INDEX "_project_pages_v_blocks_key_figures_2_items_locale_idx" ON "_project_pages_v_blocks_key_figures_2_items" USING btree ("_locale");
  CREATE INDEX "_project_pages_v_blocks_key_figures_2_order_idx" ON "_project_pages_v_blocks_key_figures_2" USING btree ("_order");
  CREATE INDEX "_project_pages_v_blocks_key_figures_2_parent_id_idx" ON "_project_pages_v_blocks_key_figures_2" USING btree ("_parent_id");
  CREATE INDEX "_project_pages_v_blocks_key_figures_2_path_idx" ON "_project_pages_v_blocks_key_figures_2" USING btree ("_path");
  CREATE INDEX "_project_pages_v_blocks_key_figures_2_locale_idx" ON "_project_pages_v_blocks_key_figures_2" USING btree ("_locale");
  CREATE INDEX "_project_pages_v_blocks_chart_2_annotations_order_idx" ON "_project_pages_v_blocks_chart_2_annotations" USING btree ("_order");
  CREATE INDEX "_project_pages_v_blocks_chart_2_annotations_parent_id_idx" ON "_project_pages_v_blocks_chart_2_annotations" USING btree ("_parent_id");
  CREATE INDEX "_project_pages_v_blocks_chart_2_annotations_locale_idx" ON "_project_pages_v_blocks_chart_2_annotations" USING btree ("_locale");
  CREATE INDEX "_project_pages_v_blocks_chart_2_order_idx" ON "_project_pages_v_blocks_chart_2" USING btree ("_order");
  CREATE INDEX "_project_pages_v_blocks_chart_2_parent_id_idx" ON "_project_pages_v_blocks_chart_2" USING btree ("_parent_id");
  CREATE INDEX "_project_pages_v_blocks_chart_2_path_idx" ON "_project_pages_v_blocks_chart_2" USING btree ("_path");
  CREATE INDEX "_project_pages_v_blocks_chart_2_locale_idx" ON "_project_pages_v_blocks_chart_2" USING btree ("_locale");
  CREATE INDEX "_project_pages_v_blocks_data_table_2_order_idx" ON "_project_pages_v_blocks_data_table_2" USING btree ("_order");
  CREATE INDEX "_project_pages_v_blocks_data_table_2_parent_id_idx" ON "_project_pages_v_blocks_data_table_2" USING btree ("_parent_id");
  CREATE INDEX "_project_pages_v_blocks_data_table_2_path_idx" ON "_project_pages_v_blocks_data_table_2" USING btree ("_path");
  CREATE INDEX "_project_pages_v_blocks_data_table_2_locale_idx" ON "_project_pages_v_blocks_data_table_2" USING btree ("_locale");
  CREATE INDEX "_project_pages_v_blocks_events_calendar_2_order_idx" ON "_project_pages_v_blocks_events_calendar_2" USING btree ("_order");
  CREATE INDEX "_project_pages_v_blocks_events_calendar_2_parent_id_idx" ON "_project_pages_v_blocks_events_calendar_2" USING btree ("_parent_id");
  CREATE INDEX "_project_pages_v_blocks_events_calendar_2_path_idx" ON "_project_pages_v_blocks_events_calendar_2" USING btree ("_path");
  CREATE INDEX "_project_pages_v_blocks_events_calendar_2_locale_idx" ON "_project_pages_v_blocks_events_calendar_2" USING btree ("_locale");
  CREATE INDEX "_project_pages_v_blocks_people_widget_2_order_idx" ON "_project_pages_v_blocks_people_widget_2" USING btree ("_order");
  CREATE INDEX "_project_pages_v_blocks_people_widget_2_parent_id_idx" ON "_project_pages_v_blocks_people_widget_2" USING btree ("_parent_id");
  CREATE INDEX "_project_pages_v_blocks_people_widget_2_path_idx" ON "_project_pages_v_blocks_people_widget_2" USING btree ("_path");
  CREATE INDEX "_project_pages_v_blocks_people_widget_2_locale_idx" ON "_project_pages_v_blocks_people_widget_2" USING btree ("_locale");
  CREATE INDEX "_project_pages_v_blocks_grid_card_2_order_idx" ON "_project_pages_v_blocks_grid_card_2" USING btree ("_order");
  CREATE INDEX "_project_pages_v_blocks_grid_card_2_parent_id_idx" ON "_project_pages_v_blocks_grid_card_2" USING btree ("_parent_id");
  CREATE INDEX "_project_pages_v_blocks_grid_card_2_path_idx" ON "_project_pages_v_blocks_grid_card_2" USING btree ("_path");
  CREATE INDEX "_project_pages_v_blocks_grid_card_2_locale_idx" ON "_project_pages_v_blocks_grid_card_2" USING btree ("_locale");
  CREATE INDEX "_project_pages_v_blocks_grid_card_2_image_image_asset_idx" ON "_project_pages_v_blocks_grid_card_2" USING btree ("image_asset_id");
  CREATE INDEX "_project_pages_v_blocks_grid_agenda_2_order_idx" ON "_project_pages_v_blocks_grid_agenda_2" USING btree ("_order");
  CREATE INDEX "_project_pages_v_blocks_grid_agenda_2_parent_id_idx" ON "_project_pages_v_blocks_grid_agenda_2" USING btree ("_parent_id");
  CREATE INDEX "_project_pages_v_blocks_grid_agenda_2_path_idx" ON "_project_pages_v_blocks_grid_agenda_2" USING btree ("_path");
  CREATE INDEX "_project_pages_v_blocks_grid_agenda_2_locale_idx" ON "_project_pages_v_blocks_grid_agenda_2" USING btree ("_locale");
  CREATE INDEX "_project_pages_v_blocks_grid_agenda_2_agenda_idx" ON "_project_pages_v_blocks_grid_agenda_2" USING btree ("agenda_id");
  CREATE INDEX "_project_pages_v_blocks_grid_news_2_order_idx" ON "_project_pages_v_blocks_grid_news_2" USING btree ("_order");
  CREATE INDEX "_project_pages_v_blocks_grid_news_2_parent_id_idx" ON "_project_pages_v_blocks_grid_news_2" USING btree ("_parent_id");
  CREATE INDEX "_project_pages_v_blocks_grid_news_2_path_idx" ON "_project_pages_v_blocks_grid_news_2" USING btree ("_path");
  CREATE INDEX "_project_pages_v_blocks_grid_news_2_locale_idx" ON "_project_pages_v_blocks_grid_news_2" USING btree ("_locale");
  CREATE INDEX "_project_pages_v_blocks_grid_news_2_news_post_idx" ON "_project_pages_v_blocks_grid_news_2" USING btree ("news_post_id");
  CREATE INDEX "_project_pages_v_blocks_grid_row_2_order_idx" ON "_project_pages_v_blocks_grid_row_2" USING btree ("_order");
  CREATE INDEX "_project_pages_v_blocks_grid_row_2_parent_id_idx" ON "_project_pages_v_blocks_grid_row_2" USING btree ("_parent_id");
  CREATE INDEX "_project_pages_v_blocks_grid_row_2_path_idx" ON "_project_pages_v_blocks_grid_row_2" USING btree ("_path");
  CREATE INDEX "_project_pages_v_blocks_grid_row_2_locale_idx" ON "_project_pages_v_blocks_grid_row_2" USING btree ("_locale");
  CREATE INDEX "_project_pages_v_blocks_grid_row_2_header_image_header_i_idx" ON "_project_pages_v_blocks_grid_row_2" USING btree ("header_image_asset_id");
  CREATE INDEX "_project_pages_v_blocks_grid_row_2_background_background_idx" ON "_project_pages_v_blocks_grid_row_2" USING btree ("background_svg_pattern_id");
  CREATE INDEX "_project_pages_v_blocks_grid_row_2_background_image_back_idx" ON "_project_pages_v_blocks_grid_row_2" USING btree ("background_image_asset_id");
  CREATE INDEX "_project_pages_v_blocks_region_map_2_order_idx" ON "_project_pages_v_blocks_region_map_2" USING btree ("_order");
  CREATE INDEX "_project_pages_v_blocks_region_map_2_parent_id_idx" ON "_project_pages_v_blocks_region_map_2" USING btree ("_parent_id");
  CREATE INDEX "_project_pages_v_blocks_region_map_2_path_idx" ON "_project_pages_v_blocks_region_map_2" USING btree ("_path");
  CREATE INDEX "_project_pages_v_blocks_region_map_2_locale_idx" ON "_project_pages_v_blocks_region_map_2" USING btree ("_locale");
  CREATE INDEX "_project_pages_v_blocks_community_carousel_2_order_idx" ON "_project_pages_v_blocks_community_carousel_2" USING btree ("_order");
  CREATE INDEX "_project_pages_v_blocks_community_carousel_2_parent_id_idx" ON "_project_pages_v_blocks_community_carousel_2" USING btree ("_parent_id");
  CREATE INDEX "_project_pages_v_blocks_community_carousel_2_path_idx" ON "_project_pages_v_blocks_community_carousel_2" USING btree ("_path");
  CREATE INDEX "_project_pages_v_blocks_community_carousel_2_locale_idx" ON "_project_pages_v_blocks_community_carousel_2" USING btree ("_locale");
  CREATE INDEX "_project_pages_v_blocks_atlas_embed_2_order_idx" ON "_project_pages_v_blocks_atlas_embed_2" USING btree ("_order");
  CREATE INDEX "_project_pages_v_blocks_atlas_embed_2_parent_id_idx" ON "_project_pages_v_blocks_atlas_embed_2" USING btree ("_parent_id");
  CREATE INDEX "_project_pages_v_blocks_atlas_embed_2_path_idx" ON "_project_pages_v_blocks_atlas_embed_2" USING btree ("_path");
  CREATE INDEX "_project_pages_v_blocks_atlas_embed_2_locale_idx" ON "_project_pages_v_blocks_atlas_embed_2" USING btree ("_locale");
  CREATE INDEX "_project_pages_v_blocks_cta1_2_links_order_idx" ON "_project_pages_v_blocks_cta1_2_links" USING btree ("_order");
  CREATE INDEX "_project_pages_v_blocks_cta1_2_links_parent_id_idx" ON "_project_pages_v_blocks_cta1_2_links" USING btree ("_parent_id");
  CREATE INDEX "_project_pages_v_blocks_cta1_2_links_locale_idx" ON "_project_pages_v_blocks_cta1_2_links" USING btree ("_locale");
  CREATE INDEX "_project_pages_v_blocks_cta1_2_order_idx" ON "_project_pages_v_blocks_cta1_2" USING btree ("_order");
  CREATE INDEX "_project_pages_v_blocks_cta1_2_parent_id_idx" ON "_project_pages_v_blocks_cta1_2" USING btree ("_parent_id");
  CREATE INDEX "_project_pages_v_blocks_cta1_2_path_idx" ON "_project_pages_v_blocks_cta1_2" USING btree ("_path");
  CREATE INDEX "_project_pages_v_blocks_cta1_2_locale_idx" ON "_project_pages_v_blocks_cta1_2" USING btree ("_locale");
  CREATE INDEX "_project_pages_v_blocks_cta1_2_background_background_svg_idx" ON "_project_pages_v_blocks_cta1_2" USING btree ("background_svg_pattern_id");
  CREATE INDEX "_project_pages_v_blocks_cta1_2_background_image_backgrou_idx" ON "_project_pages_v_blocks_cta1_2" USING btree ("background_image_asset_id");
  CREATE INDEX "_project_pages_v_blocks_submit_story_banner_2_order_idx" ON "_project_pages_v_blocks_submit_story_banner_2" USING btree ("_order");
  CREATE INDEX "_project_pages_v_blocks_submit_story_banner_2_parent_id_idx" ON "_project_pages_v_blocks_submit_story_banner_2" USING btree ("_parent_id");
  CREATE INDEX "_project_pages_v_blocks_submit_story_banner_2_path_idx" ON "_project_pages_v_blocks_submit_story_banner_2" USING btree ("_path");
  CREATE INDEX "_project_pages_v_blocks_submit_story_banner_2_locale_idx" ON "_project_pages_v_blocks_submit_story_banner_2" USING btree ("_locale");
  CREATE INDEX "_project_pages_v_blocks_submit_story_banner_2_illustrati_idx" ON "_project_pages_v_blocks_submit_story_banner_2" USING btree ("illustration_asset_id");
  CREATE INDEX "_project_pages_v_blocks_form_newsletter_2_order_idx" ON "_project_pages_v_blocks_form_newsletter_2" USING btree ("_order");
  CREATE INDEX "_project_pages_v_blocks_form_newsletter_2_parent_id_idx" ON "_project_pages_v_blocks_form_newsletter_2" USING btree ("_parent_id");
  CREATE INDEX "_project_pages_v_blocks_form_newsletter_2_path_idx" ON "_project_pages_v_blocks_form_newsletter_2" USING btree ("_path");
  CREATE INDEX "_project_pages_v_blocks_form_newsletter_2_locale_idx" ON "_project_pages_v_blocks_form_newsletter_2" USING btree ("_locale");
  CREATE INDEX "_project_pages_v_blocks_logo_cloud1_2_images_order_idx" ON "_project_pages_v_blocks_logo_cloud1_2_images" USING btree ("_order");
  CREATE INDEX "_project_pages_v_blocks_logo_cloud1_2_images_parent_id_idx" ON "_project_pages_v_blocks_logo_cloud1_2_images" USING btree ("_parent_id");
  CREATE INDEX "_project_pages_v_blocks_logo_cloud1_2_images_locale_idx" ON "_project_pages_v_blocks_logo_cloud1_2_images" USING btree ("_locale");
  CREATE INDEX "_project_pages_v_blocks_logo_cloud1_2_images_asset_idx" ON "_project_pages_v_blocks_logo_cloud1_2_images" USING btree ("asset_id");
  CREATE INDEX "_project_pages_v_blocks_logo_cloud1_2_order_idx" ON "_project_pages_v_blocks_logo_cloud1_2" USING btree ("_order");
  CREATE INDEX "_project_pages_v_blocks_logo_cloud1_2_parent_id_idx" ON "_project_pages_v_blocks_logo_cloud1_2" USING btree ("_parent_id");
  CREATE INDEX "_project_pages_v_blocks_logo_cloud1_2_path_idx" ON "_project_pages_v_blocks_logo_cloud1_2" USING btree ("_path");
  CREATE INDEX "_project_pages_v_blocks_logo_cloud1_2_locale_idx" ON "_project_pages_v_blocks_logo_cloud1_2" USING btree ("_locale");
  CREATE INDEX "_project_pages_v_blocks_carousel2_2_order_idx" ON "_project_pages_v_blocks_carousel2_2" USING btree ("_order");
  CREATE INDEX "_project_pages_v_blocks_carousel2_2_parent_id_idx" ON "_project_pages_v_blocks_carousel2_2" USING btree ("_parent_id");
  CREATE INDEX "_project_pages_v_blocks_carousel2_2_path_idx" ON "_project_pages_v_blocks_carousel2_2" USING btree ("_path");
  CREATE INDEX "_project_pages_v_blocks_carousel2_2_locale_idx" ON "_project_pages_v_blocks_carousel2_2" USING btree ("_locale");
  CREATE INDEX "_project_pages_v_parent_idx" ON "_project_pages_v" USING btree ("parent_id");
  CREATE INDEX "_project_pages_v_version_version__projectpages_pages_ord_idx" ON "_project_pages_v" USING btree ("version__projectpages_pages_order");
  CREATE INDEX "_project_pages_v_version_version_project_idx" ON "_project_pages_v" USING btree ("version_project_id");
  CREATE INDEX "_project_pages_v_version_version_slug_idx" ON "_project_pages_v" USING btree ("version_slug");
  CREATE INDEX "_project_pages_v_version_og_image_version_og_image_asset_idx" ON "_project_pages_v" USING btree ("version_og_image_asset_id");
  CREATE INDEX "_project_pages_v_version_version_updated_at_idx" ON "_project_pages_v" USING btree ("version_updated_at");
  CREATE INDEX "_project_pages_v_version_version_created_at_idx" ON "_project_pages_v" USING btree ("version_created_at");
  CREATE INDEX "_project_pages_v_version_version__status_idx" ON "_project_pages_v" USING btree ("version__status");
  CREATE INDEX "_project_pages_v_created_at_idx" ON "_project_pages_v" USING btree ("created_at");
  CREATE INDEX "_project_pages_v_updated_at_idx" ON "_project_pages_v" USING btree ("updated_at");
  CREATE INDEX "_project_pages_v_snapshot_idx" ON "_project_pages_v" USING btree ("snapshot");
  CREATE INDEX "_project_pages_v_published_locale_idx" ON "_project_pages_v" USING btree ("published_locale");
  CREATE INDEX "_project_pages_v_latest_idx" ON "_project_pages_v" USING btree ("latest");
  CREATE INDEX "_project_pages_v_autosave_idx" ON "_project_pages_v" USING btree ("autosave");
  CREATE INDEX "version_project_version_slug_idx" ON "_project_pages_v" USING btree ("version_project_id","version_slug");
  CREATE UNIQUE INDEX "_project_pages_v_locales_locale_parent_id_unique" ON "_project_pages_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_project_pages_v_rels_order_idx" ON "_project_pages_v_rels" USING btree ("order");
  CREATE INDEX "_project_pages_v_rels_parent_idx" ON "_project_pages_v_rels" USING btree ("parent_id");
  CREATE INDEX "_project_pages_v_rels_path_idx" ON "_project_pages_v_rels" USING btree ("path");
  CREATE INDEX "_project_pages_v_rels_locale_idx" ON "_project_pages_v_rels" USING btree ("locale");
  CREATE INDEX "_project_pages_v_rels_case_studies_id_idx" ON "_project_pages_v_rels" USING btree ("case_studies_id","locale");
  CREATE INDEX "_project_pages_v_rels_news_posts_id_idx" ON "_project_pages_v_rels" USING btree ("news_posts_id","locale");
  CREATE INDEX "_project_pages_v_rels_events_id_idx" ON "_project_pages_v_rels" USING btree ("events_id","locale");
  CREATE INDEX "_project_pages_v_rels_lived_experiences_id_idx" ON "_project_pages_v_rels" USING btree ("lived_experiences_id","locale");
  CREATE INDEX "_project_pages_v_rels_research_outputs_id_idx" ON "_project_pages_v_rels" USING btree ("research_outputs_id","locale");
  CREATE INDEX "_project_pages_v_rels_agendas_id_idx" ON "_project_pages_v_rels" USING btree ("agendas_id","locale");
  CREATE INDEX "_project_pages_v_rels_regional_communities_id_idx" ON "_project_pages_v_rels" USING btree ("regional_communities_id","locale");
  CREATE INDEX "_project_pages_v_rels_tags_id_idx" ON "_project_pages_v_rels" USING btree ("tags_id","locale");
  CREATE INDEX "_project_pages_v_rels_organizations_id_idx" ON "_project_pages_v_rels" USING btree ("organizations_id","locale");
  CREATE INDEX "_project_pages_v_rels_testimonials_id_idx" ON "_project_pages_v_rels" USING btree ("testimonials_id","locale");
  ALTER TABLE "news_posts_rels" ADD CONSTRAINT "news_posts_rels_projects_fk" FOREIGN KEY ("projects_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_news_posts_v_rels" ADD CONSTRAINT "_news_posts_v_rels_projects_fk" FOREIGN KEY ("projects_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "events_rels" ADD CONSTRAINT "events_rels_projects_fk" FOREIGN KEY ("projects_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "case_studies_rels" ADD CONSTRAINT "case_studies_rels_projects_fk" FOREIGN KEY ("projects_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_case_studies_v_rels" ADD CONSTRAINT "_case_studies_v_rels_projects_fk" FOREIGN KEY ("projects_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "lived_experiences_rels" ADD CONSTRAINT "lived_experiences_rels_projects_fk" FOREIGN KEY ("projects_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_lived_experiences_v_rels" ADD CONSTRAINT "_lived_experiences_v_rels_projects_fk" FOREIGN KEY ("projects_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "research_outputs_rels" ADD CONSTRAINT "research_outputs_rels_projects_fk" FOREIGN KEY ("projects_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "agendas_rels" ADD CONSTRAINT "agendas_rels_projects_fk" FOREIGN KEY ("projects_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects" ADD CONSTRAINT "projects_cover_image_asset_id_media_id_fk" FOREIGN KEY ("cover_image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects" ADD CONSTRAINT "projects_og_image_asset_id_media_id_fk" FOREIGN KEY ("og_image_asset_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects_rels" ADD CONSTRAINT "projects_rels_case_studies_fk" FOREIGN KEY ("case_studies_id") REFERENCES "public"."case_studies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_rels" ADD CONSTRAINT "projects_rels_news_posts_fk" FOREIGN KEY ("news_posts_id") REFERENCES "public"."news_posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_rels" ADD CONSTRAINT "projects_rels_events_fk" FOREIGN KEY ("events_id") REFERENCES "public"."events"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_rels" ADD CONSTRAINT "projects_rels_lived_experiences_fk" FOREIGN KEY ("lived_experiences_id") REFERENCES "public"."lived_experiences"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_rels" ADD CONSTRAINT "projects_rels_research_outputs_fk" FOREIGN KEY ("research_outputs_id") REFERENCES "public"."research_outputs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_rels" ADD CONSTRAINT "projects_rels_agendas_fk" FOREIGN KEY ("agendas_id") REFERENCES "public"."agendas"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_rels" ADD CONSTRAINT "projects_rels_regional_communities_fk" FOREIGN KEY ("regional_communities_id") REFERENCES "public"."regional_communities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_rels" ADD CONSTRAINT "projects_rels_testimonials_fk" FOREIGN KEY ("testimonials_id") REFERENCES "public"."testimonials"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_project_pages_fk" FOREIGN KEY ("project_pages_id") REFERENCES "public"."project_pages"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "news_posts_rels_projects_id_idx" ON "news_posts_rels" USING btree ("projects_id");
  CREATE INDEX "_news_posts_v_rels_projects_id_idx" ON "_news_posts_v_rels" USING btree ("projects_id");
  CREATE INDEX "events_rels_projects_id_idx" ON "events_rels" USING btree ("projects_id");
  CREATE INDEX "case_studies_rels_projects_id_idx" ON "case_studies_rels" USING btree ("projects_id");
  CREATE INDEX "_case_studies_v_rels_projects_id_idx" ON "_case_studies_v_rels" USING btree ("projects_id");
  CREATE INDEX "lived_experiences_rels_projects_id_idx" ON "lived_experiences_rels" USING btree ("projects_id");
  CREATE INDEX "_lived_experiences_v_rels_projects_id_idx" ON "_lived_experiences_v_rels" USING btree ("projects_id");
  CREATE INDEX "research_outputs_rels_projects_id_idx" ON "research_outputs_rels" USING btree ("projects_id");
  CREATE INDEX "agendas_rels_projects_id_idx" ON "agendas_rels" USING btree ("projects_id");
  CREATE INDEX "projects_cover_image_cover_image_asset_idx" ON "projects" USING btree ("cover_image_asset_id");
  CREATE INDEX "projects_og_image_og_image_asset_idx" ON "projects" USING btree ("og_image_asset_id");
  CREATE INDEX "projects__status_idx" ON "projects" USING btree ("_status");
  CREATE INDEX "projects_rels_locale_idx" ON "projects_rels" USING btree ("locale");
  CREATE INDEX "projects_rels_case_studies_id_idx" ON "projects_rels" USING btree ("case_studies_id","locale");
  CREATE INDEX "projects_rels_news_posts_id_idx" ON "projects_rels" USING btree ("news_posts_id","locale");
  CREATE INDEX "projects_rels_events_id_idx" ON "projects_rels" USING btree ("events_id","locale");
  CREATE INDEX "projects_rels_lived_experiences_id_idx" ON "projects_rels" USING btree ("lived_experiences_id","locale");
  CREATE INDEX "projects_rels_research_outputs_id_idx" ON "projects_rels" USING btree ("research_outputs_id","locale");
  CREATE INDEX "projects_rels_agendas_id_idx" ON "projects_rels" USING btree ("agendas_id","locale");
  CREATE INDEX "projects_rels_regional_communities_id_idx" ON "projects_rels" USING btree ("regional_communities_id","locale");
  CREATE INDEX "projects_rels_testimonials_id_idx" ON "projects_rels" USING btree ("testimonials_id","locale");
  CREATE INDEX "payload_locked_documents_rels_project_pages_id_idx" ON "payload_locked_documents_rels" USING btree ("project_pages_id");
  CREATE INDEX "projects_rels_organizations_id_idx" ON "projects_rels" USING btree ("organizations_id","locale");
  CREATE INDEX "projects_rels_tags_id_idx" ON "projects_rels" USING btree ("tags_id","locale");
`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "projects_blocks_hero1_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_hero1_links_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_hero1" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_hero1_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_hero2_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_hero2_links_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_hero2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_hero2_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_section_header" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_section_header_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_split_content" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_split_content_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_split_image" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_split_image_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_split_row" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_text_section" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_text_section_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_pictures_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_pictures_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_pictures" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_pictures_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_carousel1_images" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_carousel1_images_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_carousel1" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_carousel1_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_timeline_row_timelines" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_timeline_row_timelines_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_timeline_row" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_faqs_faqs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_faqs_faqs_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_faqs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_content_feed_kinds" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_content_feed_filters_regions" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_content_feed" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_content_feed_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_key_figures_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_key_figures_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_key_figures" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_key_figures_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_chart_annotations" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_chart" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_chart_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_data_table" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_data_table_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_events_calendar" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_events_calendar_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_people_widget" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_people_widget_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_grid_card" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_grid_card_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_grid_agenda" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_grid_news" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_grid_news_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_grid_row" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_grid_row_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_region_map" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_region_map_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_community_carousel" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_community_carousel_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_atlas_embed" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_cta1_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_cta1_links_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_cta1" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_cta1_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_submit_story_banner" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_submit_story_banner_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_form_newsletter" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_form_newsletter_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_logo_cloud1_images" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_logo_cloud1_images_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_logo_cloud1" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_logo_cloud1_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_carousel2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_carousel2_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_hero1_2_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_hero1_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_hero2_2_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_hero2_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_section_header_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_split_content_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_split_image_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_split_row_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_text_section_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_pictures_2_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_pictures_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_carousel1_2_images" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_carousel1_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_timeline_row_2_timelines" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_timeline_row_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_faqs_2_faqs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_faqs_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_content_feed_2_kinds" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_content_feed_2_filters_regions" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_content_feed_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_key_figures_2_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_key_figures_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_chart_2_annotations" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_chart_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_data_table_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_events_calendar_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_people_widget_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_grid_card_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_grid_agenda_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_grid_news_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_grid_row_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_region_map_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_community_carousel_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_atlas_embed_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_cta1_2_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_cta1_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_submit_story_banner_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_form_newsletter_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_logo_cloud1_2_images" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_logo_cloud1_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_blocks_carousel2_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "projects_regions" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_hero1_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_hero1_links_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_hero1" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_hero1_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_hero2_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_hero2_links_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_hero2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_hero2_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_section_header" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_section_header_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_split_content" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_split_content_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_split_image" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_split_image_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_split_row" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_text_section" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_text_section_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_pictures_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_pictures_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_pictures" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_pictures_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_carousel1_images" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_carousel1_images_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_carousel1" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_carousel1_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_timeline_row_timelines" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_timeline_row_timelines_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_timeline_row" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_faqs_faqs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_faqs_faqs_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_faqs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_content_feed_kinds" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_content_feed_filters_regions" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_content_feed" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_content_feed_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_key_figures_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_key_figures_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_key_figures" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_key_figures_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_chart_annotations" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_chart" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_chart_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_data_table" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_data_table_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_events_calendar" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_events_calendar_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_people_widget" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_people_widget_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_grid_card" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_grid_card_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_grid_agenda" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_grid_news" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_grid_news_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_grid_row" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_grid_row_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_region_map" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_region_map_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_community_carousel" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_community_carousel_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_atlas_embed" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_cta1_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_cta1_links_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_cta1" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_cta1_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_submit_story_banner" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_submit_story_banner_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_form_newsletter" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_form_newsletter_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_logo_cloud1_images" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_logo_cloud1_images_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_logo_cloud1" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_logo_cloud1_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_carousel2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_carousel2_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_hero1_2_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_hero1_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_hero2_2_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_hero2_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_section_header_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_split_content_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_split_image_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_split_row_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_text_section_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_pictures_2_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_pictures_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_carousel1_2_images" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_carousel1_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_timeline_row_2_timelines" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_timeline_row_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_faqs_2_faqs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_faqs_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_content_feed_2_kinds" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_content_feed_2_filters_regions" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_content_feed_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_key_figures_2_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_key_figures_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_chart_2_annotations" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_chart_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_data_table_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_events_calendar_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_people_widget_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_grid_card_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_grid_agenda_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_grid_news_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_grid_row_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_region_map_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_community_carousel_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_atlas_embed_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_cta1_2_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_cta1_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_submit_story_banner_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_form_newsletter_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_logo_cloud1_2_images" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_logo_cloud1_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_blocks_carousel2_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_version_regions" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_version_coverage_area" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_blocks_hero1_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_blocks_hero1_links_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_blocks_hero1" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_blocks_hero1_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_blocks_hero2_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_blocks_hero2_links_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_blocks_hero2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_blocks_hero2_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_blocks_section_header" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_blocks_section_header_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_blocks_split_content" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_blocks_split_content_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_blocks_split_image" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_blocks_split_image_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_blocks_split_row" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_blocks_text_section" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_blocks_text_section_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_blocks_pictures_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_blocks_pictures_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_blocks_pictures" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_blocks_pictures_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_blocks_carousel1_images" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_blocks_carousel1_images_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_blocks_carousel1" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_blocks_carousel1_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_blocks_timeline_row_timelines" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_blocks_timeline_row_timelines_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_blocks_timeline_row" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_blocks_faqs_faqs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_blocks_faqs_faqs_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_blocks_faqs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_blocks_content_feed_kinds" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_blocks_content_feed_filters_regions" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_blocks_content_feed" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_blocks_content_feed_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_blocks_key_figures_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_blocks_key_figures_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_blocks_key_figures" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_blocks_key_figures_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_blocks_chart_annotations" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_blocks_chart" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_blocks_chart_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_blocks_data_table" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_blocks_data_table_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_blocks_events_calendar" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_blocks_events_calendar_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_blocks_people_widget" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_blocks_people_widget_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_blocks_grid_card" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_blocks_grid_card_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_blocks_grid_agenda" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_blocks_grid_news" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_blocks_grid_news_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_blocks_grid_row" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_blocks_grid_row_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_blocks_region_map" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_blocks_region_map_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_blocks_community_carousel" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_blocks_community_carousel_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_blocks_atlas_embed" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_blocks_cta1_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_blocks_cta1_links_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_blocks_cta1" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_blocks_cta1_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_blocks_submit_story_banner" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_blocks_submit_story_banner_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_blocks_form_newsletter" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_blocks_form_newsletter_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_blocks_logo_cloud1_images" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_blocks_logo_cloud1_images_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_blocks_logo_cloud1" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_blocks_logo_cloud1_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_blocks_carousel2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_blocks_carousel2_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_blocks_hero1_2_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_blocks_hero1_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_blocks_hero2_2_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_blocks_hero2_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_blocks_section_header_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_blocks_split_content_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_blocks_split_image_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_blocks_split_row_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_blocks_text_section_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_blocks_pictures_2_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_blocks_pictures_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_blocks_carousel1_2_images" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_blocks_carousel1_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_blocks_timeline_row_2_timelines" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_blocks_timeline_row_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_blocks_faqs_2_faqs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_blocks_faqs_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_blocks_content_feed_2_kinds" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_blocks_content_feed_2_filters_regions" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_blocks_content_feed_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_blocks_key_figures_2_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_blocks_key_figures_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_blocks_chart_2_annotations" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_blocks_chart_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_blocks_data_table_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_blocks_events_calendar_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_blocks_people_widget_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_blocks_grid_card_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_blocks_grid_agenda_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_blocks_grid_news_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_blocks_grid_row_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_blocks_region_map_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_blocks_community_carousel_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_blocks_atlas_embed_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_blocks_cta1_2_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_blocks_cta1_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_blocks_submit_story_banner_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_blocks_form_newsletter_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_blocks_logo_cloud1_2_images" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_blocks_logo_cloud1_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_blocks_carousel2_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "project_pages_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_blocks_hero1_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_blocks_hero1_links_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_blocks_hero1" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_blocks_hero1_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_blocks_hero2_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_blocks_hero2_links_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_blocks_hero2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_blocks_hero2_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_blocks_section_header" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_blocks_section_header_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_blocks_split_content" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_blocks_split_content_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_blocks_split_image" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_blocks_split_image_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_blocks_split_row" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_blocks_text_section" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_blocks_text_section_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_blocks_pictures_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_blocks_pictures_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_blocks_pictures" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_blocks_pictures_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_blocks_carousel1_images" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_blocks_carousel1_images_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_blocks_carousel1" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_blocks_carousel1_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_blocks_timeline_row_timelines" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_blocks_timeline_row_timelines_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_blocks_timeline_row" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_blocks_faqs_faqs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_blocks_faqs_faqs_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_blocks_faqs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_blocks_content_feed_kinds" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_blocks_content_feed_filters_regions" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_blocks_content_feed" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_blocks_content_feed_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_blocks_key_figures_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_blocks_key_figures_items_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_blocks_key_figures" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_blocks_key_figures_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_blocks_chart_annotations" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_blocks_chart" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_blocks_chart_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_blocks_data_table" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_blocks_data_table_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_blocks_events_calendar" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_blocks_events_calendar_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_blocks_people_widget" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_blocks_people_widget_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_blocks_grid_card" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_blocks_grid_card_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_blocks_grid_agenda" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_blocks_grid_news" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_blocks_grid_news_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_blocks_grid_row" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_blocks_grid_row_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_blocks_region_map" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_blocks_region_map_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_blocks_community_carousel" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_blocks_community_carousel_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_blocks_atlas_embed" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_blocks_cta1_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_blocks_cta1_links_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_blocks_cta1" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_blocks_cta1_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_blocks_submit_story_banner" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_blocks_submit_story_banner_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_blocks_form_newsletter" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_blocks_form_newsletter_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_blocks_logo_cloud1_images" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_blocks_logo_cloud1_images_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_blocks_logo_cloud1" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_blocks_logo_cloud1_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_blocks_carousel2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_blocks_carousel2_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_blocks_hero1_2_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_blocks_hero1_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_blocks_hero2_2_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_blocks_hero2_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_blocks_section_header_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_blocks_split_content_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_blocks_split_image_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_blocks_split_row_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_blocks_text_section_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_blocks_pictures_2_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_blocks_pictures_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_blocks_carousel1_2_images" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_blocks_carousel1_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_blocks_timeline_row_2_timelines" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_blocks_timeline_row_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_blocks_faqs_2_faqs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_blocks_faqs_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_blocks_content_feed_2_kinds" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_blocks_content_feed_2_filters_regions" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_blocks_content_feed_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_blocks_key_figures_2_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_blocks_key_figures_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_blocks_chart_2_annotations" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_blocks_chart_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_blocks_data_table_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_blocks_events_calendar_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_blocks_people_widget_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_blocks_grid_card_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_blocks_grid_agenda_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_blocks_grid_news_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_blocks_grid_row_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_blocks_region_map_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_blocks_community_carousel_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_blocks_atlas_embed_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_blocks_cta1_2_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_blocks_cta1_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_blocks_submit_story_banner_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_blocks_form_newsletter_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_blocks_logo_cloud1_2_images" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_blocks_logo_cloud1_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_blocks_carousel2_2" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_project_pages_v_rels" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "projects_blocks_hero1_links" CASCADE;
  DROP TABLE "projects_blocks_hero1_links_locales" CASCADE;
  DROP TABLE "projects_blocks_hero1" CASCADE;
  DROP TABLE "projects_blocks_hero1_locales" CASCADE;
  DROP TABLE "projects_blocks_hero2_links" CASCADE;
  DROP TABLE "projects_blocks_hero2_links_locales" CASCADE;
  DROP TABLE "projects_blocks_hero2" CASCADE;
  DROP TABLE "projects_blocks_hero2_locales" CASCADE;
  DROP TABLE "projects_blocks_section_header" CASCADE;
  DROP TABLE "projects_blocks_section_header_locales" CASCADE;
  DROP TABLE "projects_blocks_split_content" CASCADE;
  DROP TABLE "projects_blocks_split_content_locales" CASCADE;
  DROP TABLE "projects_blocks_split_image" CASCADE;
  DROP TABLE "projects_blocks_split_image_locales" CASCADE;
  DROP TABLE "projects_blocks_split_row" CASCADE;
  DROP TABLE "projects_blocks_text_section" CASCADE;
  DROP TABLE "projects_blocks_text_section_locales" CASCADE;
  DROP TABLE "projects_blocks_pictures_items" CASCADE;
  DROP TABLE "projects_blocks_pictures_items_locales" CASCADE;
  DROP TABLE "projects_blocks_pictures" CASCADE;
  DROP TABLE "projects_blocks_pictures_locales" CASCADE;
  DROP TABLE "projects_blocks_carousel1_images" CASCADE;
  DROP TABLE "projects_blocks_carousel1_images_locales" CASCADE;
  DROP TABLE "projects_blocks_carousel1" CASCADE;
  DROP TABLE "projects_blocks_carousel1_locales" CASCADE;
  DROP TABLE "projects_blocks_timeline_row_timelines" CASCADE;
  DROP TABLE "projects_blocks_timeline_row_timelines_locales" CASCADE;
  DROP TABLE "projects_blocks_timeline_row" CASCADE;
  DROP TABLE "projects_blocks_faqs_faqs" CASCADE;
  DROP TABLE "projects_blocks_faqs_faqs_locales" CASCADE;
  DROP TABLE "projects_blocks_faqs" CASCADE;
  DROP TABLE "projects_blocks_content_feed_kinds" CASCADE;
  DROP TABLE "projects_blocks_content_feed_filters_regions" CASCADE;
  DROP TABLE "projects_blocks_content_feed" CASCADE;
  DROP TABLE "projects_blocks_content_feed_locales" CASCADE;
  DROP TABLE "projects_blocks_key_figures_items" CASCADE;
  DROP TABLE "projects_blocks_key_figures_items_locales" CASCADE;
  DROP TABLE "projects_blocks_key_figures" CASCADE;
  DROP TABLE "projects_blocks_key_figures_locales" CASCADE;
  DROP TABLE "projects_blocks_chart_annotations" CASCADE;
  DROP TABLE "projects_blocks_chart" CASCADE;
  DROP TABLE "projects_blocks_chart_locales" CASCADE;
  DROP TABLE "projects_blocks_data_table" CASCADE;
  DROP TABLE "projects_blocks_data_table_locales" CASCADE;
  DROP TABLE "projects_blocks_events_calendar" CASCADE;
  DROP TABLE "projects_blocks_events_calendar_locales" CASCADE;
  DROP TABLE "projects_blocks_people_widget" CASCADE;
  DROP TABLE "projects_blocks_people_widget_locales" CASCADE;
  DROP TABLE "projects_blocks_grid_card" CASCADE;
  DROP TABLE "projects_blocks_grid_card_locales" CASCADE;
  DROP TABLE "projects_blocks_grid_agenda" CASCADE;
  DROP TABLE "projects_blocks_grid_news" CASCADE;
  DROP TABLE "projects_blocks_grid_news_locales" CASCADE;
  DROP TABLE "projects_blocks_grid_row" CASCADE;
  DROP TABLE "projects_blocks_grid_row_locales" CASCADE;
  DROP TABLE "projects_blocks_region_map" CASCADE;
  DROP TABLE "projects_blocks_region_map_locales" CASCADE;
  DROP TABLE "projects_blocks_community_carousel" CASCADE;
  DROP TABLE "projects_blocks_community_carousel_locales" CASCADE;
  DROP TABLE "projects_blocks_atlas_embed" CASCADE;
  DROP TABLE "projects_blocks_cta1_links" CASCADE;
  DROP TABLE "projects_blocks_cta1_links_locales" CASCADE;
  DROP TABLE "projects_blocks_cta1" CASCADE;
  DROP TABLE "projects_blocks_cta1_locales" CASCADE;
  DROP TABLE "projects_blocks_submit_story_banner" CASCADE;
  DROP TABLE "projects_blocks_submit_story_banner_locales" CASCADE;
  DROP TABLE "projects_blocks_form_newsletter" CASCADE;
  DROP TABLE "projects_blocks_form_newsletter_locales" CASCADE;
  DROP TABLE "projects_blocks_logo_cloud1_images" CASCADE;
  DROP TABLE "projects_blocks_logo_cloud1_images_locales" CASCADE;
  DROP TABLE "projects_blocks_logo_cloud1" CASCADE;
  DROP TABLE "projects_blocks_logo_cloud1_locales" CASCADE;
  DROP TABLE "projects_blocks_carousel2" CASCADE;
  DROP TABLE "projects_blocks_carousel2_locales" CASCADE;
  DROP TABLE "projects_blocks_hero1_2_links" CASCADE;
  DROP TABLE "projects_blocks_hero1_2" CASCADE;
  DROP TABLE "projects_blocks_hero2_2_links" CASCADE;
  DROP TABLE "projects_blocks_hero2_2" CASCADE;
  DROP TABLE "projects_blocks_section_header_2" CASCADE;
  DROP TABLE "projects_blocks_split_content_2" CASCADE;
  DROP TABLE "projects_blocks_split_image_2" CASCADE;
  DROP TABLE "projects_blocks_split_row_2" CASCADE;
  DROP TABLE "projects_blocks_text_section_2" CASCADE;
  DROP TABLE "projects_blocks_pictures_2_items" CASCADE;
  DROP TABLE "projects_blocks_pictures_2" CASCADE;
  DROP TABLE "projects_blocks_carousel1_2_images" CASCADE;
  DROP TABLE "projects_blocks_carousel1_2" CASCADE;
  DROP TABLE "projects_blocks_timeline_row_2_timelines" CASCADE;
  DROP TABLE "projects_blocks_timeline_row_2" CASCADE;
  DROP TABLE "projects_blocks_faqs_2_faqs" CASCADE;
  DROP TABLE "projects_blocks_faqs_2" CASCADE;
  DROP TABLE "projects_blocks_content_feed_2_kinds" CASCADE;
  DROP TABLE "projects_blocks_content_feed_2_filters_regions" CASCADE;
  DROP TABLE "projects_blocks_content_feed_2" CASCADE;
  DROP TABLE "projects_blocks_key_figures_2_items" CASCADE;
  DROP TABLE "projects_blocks_key_figures_2" CASCADE;
  DROP TABLE "projects_blocks_chart_2_annotations" CASCADE;
  DROP TABLE "projects_blocks_chart_2" CASCADE;
  DROP TABLE "projects_blocks_data_table_2" CASCADE;
  DROP TABLE "projects_blocks_events_calendar_2" CASCADE;
  DROP TABLE "projects_blocks_people_widget_2" CASCADE;
  DROP TABLE "projects_blocks_grid_card_2" CASCADE;
  DROP TABLE "projects_blocks_grid_agenda_2" CASCADE;
  DROP TABLE "projects_blocks_grid_news_2" CASCADE;
  DROP TABLE "projects_blocks_grid_row_2" CASCADE;
  DROP TABLE "projects_blocks_region_map_2" CASCADE;
  DROP TABLE "projects_blocks_community_carousel_2" CASCADE;
  DROP TABLE "projects_blocks_atlas_embed_2" CASCADE;
  DROP TABLE "projects_blocks_cta1_2_links" CASCADE;
  DROP TABLE "projects_blocks_cta1_2" CASCADE;
  DROP TABLE "projects_blocks_submit_story_banner_2" CASCADE;
  DROP TABLE "projects_blocks_form_newsletter_2" CASCADE;
  DROP TABLE "projects_blocks_logo_cloud1_2_images" CASCADE;
  DROP TABLE "projects_blocks_logo_cloud1_2" CASCADE;
  DROP TABLE "projects_blocks_carousel2_2" CASCADE;
  DROP TABLE "projects_regions" CASCADE;
  DROP TABLE "_projects_v_blocks_hero1_links" CASCADE;
  DROP TABLE "_projects_v_blocks_hero1_links_locales" CASCADE;
  DROP TABLE "_projects_v_blocks_hero1" CASCADE;
  DROP TABLE "_projects_v_blocks_hero1_locales" CASCADE;
  DROP TABLE "_projects_v_blocks_hero2_links" CASCADE;
  DROP TABLE "_projects_v_blocks_hero2_links_locales" CASCADE;
  DROP TABLE "_projects_v_blocks_hero2" CASCADE;
  DROP TABLE "_projects_v_blocks_hero2_locales" CASCADE;
  DROP TABLE "_projects_v_blocks_section_header" CASCADE;
  DROP TABLE "_projects_v_blocks_section_header_locales" CASCADE;
  DROP TABLE "_projects_v_blocks_split_content" CASCADE;
  DROP TABLE "_projects_v_blocks_split_content_locales" CASCADE;
  DROP TABLE "_projects_v_blocks_split_image" CASCADE;
  DROP TABLE "_projects_v_blocks_split_image_locales" CASCADE;
  DROP TABLE "_projects_v_blocks_split_row" CASCADE;
  DROP TABLE "_projects_v_blocks_text_section" CASCADE;
  DROP TABLE "_projects_v_blocks_text_section_locales" CASCADE;
  DROP TABLE "_projects_v_blocks_pictures_items" CASCADE;
  DROP TABLE "_projects_v_blocks_pictures_items_locales" CASCADE;
  DROP TABLE "_projects_v_blocks_pictures" CASCADE;
  DROP TABLE "_projects_v_blocks_pictures_locales" CASCADE;
  DROP TABLE "_projects_v_blocks_carousel1_images" CASCADE;
  DROP TABLE "_projects_v_blocks_carousel1_images_locales" CASCADE;
  DROP TABLE "_projects_v_blocks_carousel1" CASCADE;
  DROP TABLE "_projects_v_blocks_carousel1_locales" CASCADE;
  DROP TABLE "_projects_v_blocks_timeline_row_timelines" CASCADE;
  DROP TABLE "_projects_v_blocks_timeline_row_timelines_locales" CASCADE;
  DROP TABLE "_projects_v_blocks_timeline_row" CASCADE;
  DROP TABLE "_projects_v_blocks_faqs_faqs" CASCADE;
  DROP TABLE "_projects_v_blocks_faqs_faqs_locales" CASCADE;
  DROP TABLE "_projects_v_blocks_faqs" CASCADE;
  DROP TABLE "_projects_v_blocks_content_feed_kinds" CASCADE;
  DROP TABLE "_projects_v_blocks_content_feed_filters_regions" CASCADE;
  DROP TABLE "_projects_v_blocks_content_feed" CASCADE;
  DROP TABLE "_projects_v_blocks_content_feed_locales" CASCADE;
  DROP TABLE "_projects_v_blocks_key_figures_items" CASCADE;
  DROP TABLE "_projects_v_blocks_key_figures_items_locales" CASCADE;
  DROP TABLE "_projects_v_blocks_key_figures" CASCADE;
  DROP TABLE "_projects_v_blocks_key_figures_locales" CASCADE;
  DROP TABLE "_projects_v_blocks_chart_annotations" CASCADE;
  DROP TABLE "_projects_v_blocks_chart" CASCADE;
  DROP TABLE "_projects_v_blocks_chart_locales" CASCADE;
  DROP TABLE "_projects_v_blocks_data_table" CASCADE;
  DROP TABLE "_projects_v_blocks_data_table_locales" CASCADE;
  DROP TABLE "_projects_v_blocks_events_calendar" CASCADE;
  DROP TABLE "_projects_v_blocks_events_calendar_locales" CASCADE;
  DROP TABLE "_projects_v_blocks_people_widget" CASCADE;
  DROP TABLE "_projects_v_blocks_people_widget_locales" CASCADE;
  DROP TABLE "_projects_v_blocks_grid_card" CASCADE;
  DROP TABLE "_projects_v_blocks_grid_card_locales" CASCADE;
  DROP TABLE "_projects_v_blocks_grid_agenda" CASCADE;
  DROP TABLE "_projects_v_blocks_grid_news" CASCADE;
  DROP TABLE "_projects_v_blocks_grid_news_locales" CASCADE;
  DROP TABLE "_projects_v_blocks_grid_row" CASCADE;
  DROP TABLE "_projects_v_blocks_grid_row_locales" CASCADE;
  DROP TABLE "_projects_v_blocks_region_map" CASCADE;
  DROP TABLE "_projects_v_blocks_region_map_locales" CASCADE;
  DROP TABLE "_projects_v_blocks_community_carousel" CASCADE;
  DROP TABLE "_projects_v_blocks_community_carousel_locales" CASCADE;
  DROP TABLE "_projects_v_blocks_atlas_embed" CASCADE;
  DROP TABLE "_projects_v_blocks_cta1_links" CASCADE;
  DROP TABLE "_projects_v_blocks_cta1_links_locales" CASCADE;
  DROP TABLE "_projects_v_blocks_cta1" CASCADE;
  DROP TABLE "_projects_v_blocks_cta1_locales" CASCADE;
  DROP TABLE "_projects_v_blocks_submit_story_banner" CASCADE;
  DROP TABLE "_projects_v_blocks_submit_story_banner_locales" CASCADE;
  DROP TABLE "_projects_v_blocks_form_newsletter" CASCADE;
  DROP TABLE "_projects_v_blocks_form_newsletter_locales" CASCADE;
  DROP TABLE "_projects_v_blocks_logo_cloud1_images" CASCADE;
  DROP TABLE "_projects_v_blocks_logo_cloud1_images_locales" CASCADE;
  DROP TABLE "_projects_v_blocks_logo_cloud1" CASCADE;
  DROP TABLE "_projects_v_blocks_logo_cloud1_locales" CASCADE;
  DROP TABLE "_projects_v_blocks_carousel2" CASCADE;
  DROP TABLE "_projects_v_blocks_carousel2_locales" CASCADE;
  DROP TABLE "_projects_v_blocks_hero1_2_links" CASCADE;
  DROP TABLE "_projects_v_blocks_hero1_2" CASCADE;
  DROP TABLE "_projects_v_blocks_hero2_2_links" CASCADE;
  DROP TABLE "_projects_v_blocks_hero2_2" CASCADE;
  DROP TABLE "_projects_v_blocks_section_header_2" CASCADE;
  DROP TABLE "_projects_v_blocks_split_content_2" CASCADE;
  DROP TABLE "_projects_v_blocks_split_image_2" CASCADE;
  DROP TABLE "_projects_v_blocks_split_row_2" CASCADE;
  DROP TABLE "_projects_v_blocks_text_section_2" CASCADE;
  DROP TABLE "_projects_v_blocks_pictures_2_items" CASCADE;
  DROP TABLE "_projects_v_blocks_pictures_2" CASCADE;
  DROP TABLE "_projects_v_blocks_carousel1_2_images" CASCADE;
  DROP TABLE "_projects_v_blocks_carousel1_2" CASCADE;
  DROP TABLE "_projects_v_blocks_timeline_row_2_timelines" CASCADE;
  DROP TABLE "_projects_v_blocks_timeline_row_2" CASCADE;
  DROP TABLE "_projects_v_blocks_faqs_2_faqs" CASCADE;
  DROP TABLE "_projects_v_blocks_faqs_2" CASCADE;
  DROP TABLE "_projects_v_blocks_content_feed_2_kinds" CASCADE;
  DROP TABLE "_projects_v_blocks_content_feed_2_filters_regions" CASCADE;
  DROP TABLE "_projects_v_blocks_content_feed_2" CASCADE;
  DROP TABLE "_projects_v_blocks_key_figures_2_items" CASCADE;
  DROP TABLE "_projects_v_blocks_key_figures_2" CASCADE;
  DROP TABLE "_projects_v_blocks_chart_2_annotations" CASCADE;
  DROP TABLE "_projects_v_blocks_chart_2" CASCADE;
  DROP TABLE "_projects_v_blocks_data_table_2" CASCADE;
  DROP TABLE "_projects_v_blocks_events_calendar_2" CASCADE;
  DROP TABLE "_projects_v_blocks_people_widget_2" CASCADE;
  DROP TABLE "_projects_v_blocks_grid_card_2" CASCADE;
  DROP TABLE "_projects_v_blocks_grid_agenda_2" CASCADE;
  DROP TABLE "_projects_v_blocks_grid_news_2" CASCADE;
  DROP TABLE "_projects_v_blocks_grid_row_2" CASCADE;
  DROP TABLE "_projects_v_blocks_region_map_2" CASCADE;
  DROP TABLE "_projects_v_blocks_community_carousel_2" CASCADE;
  DROP TABLE "_projects_v_blocks_atlas_embed_2" CASCADE;
  DROP TABLE "_projects_v_blocks_cta1_2_links" CASCADE;
  DROP TABLE "_projects_v_blocks_cta1_2" CASCADE;
  DROP TABLE "_projects_v_blocks_submit_story_banner_2" CASCADE;
  DROP TABLE "_projects_v_blocks_form_newsletter_2" CASCADE;
  DROP TABLE "_projects_v_blocks_logo_cloud1_2_images" CASCADE;
  DROP TABLE "_projects_v_blocks_logo_cloud1_2" CASCADE;
  DROP TABLE "_projects_v_blocks_carousel2_2" CASCADE;
  DROP TABLE "_projects_v_version_regions" CASCADE;
  DROP TABLE "_projects_v_version_coverage_area" CASCADE;
  DROP TABLE "_projects_v" CASCADE;
  DROP TABLE "_projects_v_locales" CASCADE;
  DROP TABLE "_projects_v_rels" CASCADE;
  DROP TABLE "project_pages_blocks_hero1_links" CASCADE;
  DROP TABLE "project_pages_blocks_hero1_links_locales" CASCADE;
  DROP TABLE "project_pages_blocks_hero1" CASCADE;
  DROP TABLE "project_pages_blocks_hero1_locales" CASCADE;
  DROP TABLE "project_pages_blocks_hero2_links" CASCADE;
  DROP TABLE "project_pages_blocks_hero2_links_locales" CASCADE;
  DROP TABLE "project_pages_blocks_hero2" CASCADE;
  DROP TABLE "project_pages_blocks_hero2_locales" CASCADE;
  DROP TABLE "project_pages_blocks_section_header" CASCADE;
  DROP TABLE "project_pages_blocks_section_header_locales" CASCADE;
  DROP TABLE "project_pages_blocks_split_content" CASCADE;
  DROP TABLE "project_pages_blocks_split_content_locales" CASCADE;
  DROP TABLE "project_pages_blocks_split_image" CASCADE;
  DROP TABLE "project_pages_blocks_split_image_locales" CASCADE;
  DROP TABLE "project_pages_blocks_split_row" CASCADE;
  DROP TABLE "project_pages_blocks_text_section" CASCADE;
  DROP TABLE "project_pages_blocks_text_section_locales" CASCADE;
  DROP TABLE "project_pages_blocks_pictures_items" CASCADE;
  DROP TABLE "project_pages_blocks_pictures_items_locales" CASCADE;
  DROP TABLE "project_pages_blocks_pictures" CASCADE;
  DROP TABLE "project_pages_blocks_pictures_locales" CASCADE;
  DROP TABLE "project_pages_blocks_carousel1_images" CASCADE;
  DROP TABLE "project_pages_blocks_carousel1_images_locales" CASCADE;
  DROP TABLE "project_pages_blocks_carousel1" CASCADE;
  DROP TABLE "project_pages_blocks_carousel1_locales" CASCADE;
  DROP TABLE "project_pages_blocks_timeline_row_timelines" CASCADE;
  DROP TABLE "project_pages_blocks_timeline_row_timelines_locales" CASCADE;
  DROP TABLE "project_pages_blocks_timeline_row" CASCADE;
  DROP TABLE "project_pages_blocks_faqs_faqs" CASCADE;
  DROP TABLE "project_pages_blocks_faqs_faqs_locales" CASCADE;
  DROP TABLE "project_pages_blocks_faqs" CASCADE;
  DROP TABLE "project_pages_blocks_content_feed_kinds" CASCADE;
  DROP TABLE "project_pages_blocks_content_feed_filters_regions" CASCADE;
  DROP TABLE "project_pages_blocks_content_feed" CASCADE;
  DROP TABLE "project_pages_blocks_content_feed_locales" CASCADE;
  DROP TABLE "project_pages_blocks_key_figures_items" CASCADE;
  DROP TABLE "project_pages_blocks_key_figures_items_locales" CASCADE;
  DROP TABLE "project_pages_blocks_key_figures" CASCADE;
  DROP TABLE "project_pages_blocks_key_figures_locales" CASCADE;
  DROP TABLE "project_pages_blocks_chart_annotations" CASCADE;
  DROP TABLE "project_pages_blocks_chart" CASCADE;
  DROP TABLE "project_pages_blocks_chart_locales" CASCADE;
  DROP TABLE "project_pages_blocks_data_table" CASCADE;
  DROP TABLE "project_pages_blocks_data_table_locales" CASCADE;
  DROP TABLE "project_pages_blocks_events_calendar" CASCADE;
  DROP TABLE "project_pages_blocks_events_calendar_locales" CASCADE;
  DROP TABLE "project_pages_blocks_people_widget" CASCADE;
  DROP TABLE "project_pages_blocks_people_widget_locales" CASCADE;
  DROP TABLE "project_pages_blocks_grid_card" CASCADE;
  DROP TABLE "project_pages_blocks_grid_card_locales" CASCADE;
  DROP TABLE "project_pages_blocks_grid_agenda" CASCADE;
  DROP TABLE "project_pages_blocks_grid_news" CASCADE;
  DROP TABLE "project_pages_blocks_grid_news_locales" CASCADE;
  DROP TABLE "project_pages_blocks_grid_row" CASCADE;
  DROP TABLE "project_pages_blocks_grid_row_locales" CASCADE;
  DROP TABLE "project_pages_blocks_region_map" CASCADE;
  DROP TABLE "project_pages_blocks_region_map_locales" CASCADE;
  DROP TABLE "project_pages_blocks_community_carousel" CASCADE;
  DROP TABLE "project_pages_blocks_community_carousel_locales" CASCADE;
  DROP TABLE "project_pages_blocks_atlas_embed" CASCADE;
  DROP TABLE "project_pages_blocks_cta1_links" CASCADE;
  DROP TABLE "project_pages_blocks_cta1_links_locales" CASCADE;
  DROP TABLE "project_pages_blocks_cta1" CASCADE;
  DROP TABLE "project_pages_blocks_cta1_locales" CASCADE;
  DROP TABLE "project_pages_blocks_submit_story_banner" CASCADE;
  DROP TABLE "project_pages_blocks_submit_story_banner_locales" CASCADE;
  DROP TABLE "project_pages_blocks_form_newsletter" CASCADE;
  DROP TABLE "project_pages_blocks_form_newsletter_locales" CASCADE;
  DROP TABLE "project_pages_blocks_logo_cloud1_images" CASCADE;
  DROP TABLE "project_pages_blocks_logo_cloud1_images_locales" CASCADE;
  DROP TABLE "project_pages_blocks_logo_cloud1" CASCADE;
  DROP TABLE "project_pages_blocks_logo_cloud1_locales" CASCADE;
  DROP TABLE "project_pages_blocks_carousel2" CASCADE;
  DROP TABLE "project_pages_blocks_carousel2_locales" CASCADE;
  DROP TABLE "project_pages_blocks_hero1_2_links" CASCADE;
  DROP TABLE "project_pages_blocks_hero1_2" CASCADE;
  DROP TABLE "project_pages_blocks_hero2_2_links" CASCADE;
  DROP TABLE "project_pages_blocks_hero2_2" CASCADE;
  DROP TABLE "project_pages_blocks_section_header_2" CASCADE;
  DROP TABLE "project_pages_blocks_split_content_2" CASCADE;
  DROP TABLE "project_pages_blocks_split_image_2" CASCADE;
  DROP TABLE "project_pages_blocks_split_row_2" CASCADE;
  DROP TABLE "project_pages_blocks_text_section_2" CASCADE;
  DROP TABLE "project_pages_blocks_pictures_2_items" CASCADE;
  DROP TABLE "project_pages_blocks_pictures_2" CASCADE;
  DROP TABLE "project_pages_blocks_carousel1_2_images" CASCADE;
  DROP TABLE "project_pages_blocks_carousel1_2" CASCADE;
  DROP TABLE "project_pages_blocks_timeline_row_2_timelines" CASCADE;
  DROP TABLE "project_pages_blocks_timeline_row_2" CASCADE;
  DROP TABLE "project_pages_blocks_faqs_2_faqs" CASCADE;
  DROP TABLE "project_pages_blocks_faqs_2" CASCADE;
  DROP TABLE "project_pages_blocks_content_feed_2_kinds" CASCADE;
  DROP TABLE "project_pages_blocks_content_feed_2_filters_regions" CASCADE;
  DROP TABLE "project_pages_blocks_content_feed_2" CASCADE;
  DROP TABLE "project_pages_blocks_key_figures_2_items" CASCADE;
  DROP TABLE "project_pages_blocks_key_figures_2" CASCADE;
  DROP TABLE "project_pages_blocks_chart_2_annotations" CASCADE;
  DROP TABLE "project_pages_blocks_chart_2" CASCADE;
  DROP TABLE "project_pages_blocks_data_table_2" CASCADE;
  DROP TABLE "project_pages_blocks_events_calendar_2" CASCADE;
  DROP TABLE "project_pages_blocks_people_widget_2" CASCADE;
  DROP TABLE "project_pages_blocks_grid_card_2" CASCADE;
  DROP TABLE "project_pages_blocks_grid_agenda_2" CASCADE;
  DROP TABLE "project_pages_blocks_grid_news_2" CASCADE;
  DROP TABLE "project_pages_blocks_grid_row_2" CASCADE;
  DROP TABLE "project_pages_blocks_region_map_2" CASCADE;
  DROP TABLE "project_pages_blocks_community_carousel_2" CASCADE;
  DROP TABLE "project_pages_blocks_atlas_embed_2" CASCADE;
  DROP TABLE "project_pages_blocks_cta1_2_links" CASCADE;
  DROP TABLE "project_pages_blocks_cta1_2" CASCADE;
  DROP TABLE "project_pages_blocks_submit_story_banner_2" CASCADE;
  DROP TABLE "project_pages_blocks_form_newsletter_2" CASCADE;
  DROP TABLE "project_pages_blocks_logo_cloud1_2_images" CASCADE;
  DROP TABLE "project_pages_blocks_logo_cloud1_2" CASCADE;
  DROP TABLE "project_pages_blocks_carousel2_2" CASCADE;
  DROP TABLE "project_pages" CASCADE;
  DROP TABLE "project_pages_locales" CASCADE;
  DROP TABLE "project_pages_rels" CASCADE;
  DROP TABLE "_project_pages_v_blocks_hero1_links" CASCADE;
  DROP TABLE "_project_pages_v_blocks_hero1_links_locales" CASCADE;
  DROP TABLE "_project_pages_v_blocks_hero1" CASCADE;
  DROP TABLE "_project_pages_v_blocks_hero1_locales" CASCADE;
  DROP TABLE "_project_pages_v_blocks_hero2_links" CASCADE;
  DROP TABLE "_project_pages_v_blocks_hero2_links_locales" CASCADE;
  DROP TABLE "_project_pages_v_blocks_hero2" CASCADE;
  DROP TABLE "_project_pages_v_blocks_hero2_locales" CASCADE;
  DROP TABLE "_project_pages_v_blocks_section_header" CASCADE;
  DROP TABLE "_project_pages_v_blocks_section_header_locales" CASCADE;
  DROP TABLE "_project_pages_v_blocks_split_content" CASCADE;
  DROP TABLE "_project_pages_v_blocks_split_content_locales" CASCADE;
  DROP TABLE "_project_pages_v_blocks_split_image" CASCADE;
  DROP TABLE "_project_pages_v_blocks_split_image_locales" CASCADE;
  DROP TABLE "_project_pages_v_blocks_split_row" CASCADE;
  DROP TABLE "_project_pages_v_blocks_text_section" CASCADE;
  DROP TABLE "_project_pages_v_blocks_text_section_locales" CASCADE;
  DROP TABLE "_project_pages_v_blocks_pictures_items" CASCADE;
  DROP TABLE "_project_pages_v_blocks_pictures_items_locales" CASCADE;
  DROP TABLE "_project_pages_v_blocks_pictures" CASCADE;
  DROP TABLE "_project_pages_v_blocks_pictures_locales" CASCADE;
  DROP TABLE "_project_pages_v_blocks_carousel1_images" CASCADE;
  DROP TABLE "_project_pages_v_blocks_carousel1_images_locales" CASCADE;
  DROP TABLE "_project_pages_v_blocks_carousel1" CASCADE;
  DROP TABLE "_project_pages_v_blocks_carousel1_locales" CASCADE;
  DROP TABLE "_project_pages_v_blocks_timeline_row_timelines" CASCADE;
  DROP TABLE "_project_pages_v_blocks_timeline_row_timelines_locales" CASCADE;
  DROP TABLE "_project_pages_v_blocks_timeline_row" CASCADE;
  DROP TABLE "_project_pages_v_blocks_faqs_faqs" CASCADE;
  DROP TABLE "_project_pages_v_blocks_faqs_faqs_locales" CASCADE;
  DROP TABLE "_project_pages_v_blocks_faqs" CASCADE;
  DROP TABLE "_project_pages_v_blocks_content_feed_kinds" CASCADE;
  DROP TABLE "_project_pages_v_blocks_content_feed_filters_regions" CASCADE;
  DROP TABLE "_project_pages_v_blocks_content_feed" CASCADE;
  DROP TABLE "_project_pages_v_blocks_content_feed_locales" CASCADE;
  DROP TABLE "_project_pages_v_blocks_key_figures_items" CASCADE;
  DROP TABLE "_project_pages_v_blocks_key_figures_items_locales" CASCADE;
  DROP TABLE "_project_pages_v_blocks_key_figures" CASCADE;
  DROP TABLE "_project_pages_v_blocks_key_figures_locales" CASCADE;
  DROP TABLE "_project_pages_v_blocks_chart_annotations" CASCADE;
  DROP TABLE "_project_pages_v_blocks_chart" CASCADE;
  DROP TABLE "_project_pages_v_blocks_chart_locales" CASCADE;
  DROP TABLE "_project_pages_v_blocks_data_table" CASCADE;
  DROP TABLE "_project_pages_v_blocks_data_table_locales" CASCADE;
  DROP TABLE "_project_pages_v_blocks_events_calendar" CASCADE;
  DROP TABLE "_project_pages_v_blocks_events_calendar_locales" CASCADE;
  DROP TABLE "_project_pages_v_blocks_people_widget" CASCADE;
  DROP TABLE "_project_pages_v_blocks_people_widget_locales" CASCADE;
  DROP TABLE "_project_pages_v_blocks_grid_card" CASCADE;
  DROP TABLE "_project_pages_v_blocks_grid_card_locales" CASCADE;
  DROP TABLE "_project_pages_v_blocks_grid_agenda" CASCADE;
  DROP TABLE "_project_pages_v_blocks_grid_news" CASCADE;
  DROP TABLE "_project_pages_v_blocks_grid_news_locales" CASCADE;
  DROP TABLE "_project_pages_v_blocks_grid_row" CASCADE;
  DROP TABLE "_project_pages_v_blocks_grid_row_locales" CASCADE;
  DROP TABLE "_project_pages_v_blocks_region_map" CASCADE;
  DROP TABLE "_project_pages_v_blocks_region_map_locales" CASCADE;
  DROP TABLE "_project_pages_v_blocks_community_carousel" CASCADE;
  DROP TABLE "_project_pages_v_blocks_community_carousel_locales" CASCADE;
  DROP TABLE "_project_pages_v_blocks_atlas_embed" CASCADE;
  DROP TABLE "_project_pages_v_blocks_cta1_links" CASCADE;
  DROP TABLE "_project_pages_v_blocks_cta1_links_locales" CASCADE;
  DROP TABLE "_project_pages_v_blocks_cta1" CASCADE;
  DROP TABLE "_project_pages_v_blocks_cta1_locales" CASCADE;
  DROP TABLE "_project_pages_v_blocks_submit_story_banner" CASCADE;
  DROP TABLE "_project_pages_v_blocks_submit_story_banner_locales" CASCADE;
  DROP TABLE "_project_pages_v_blocks_form_newsletter" CASCADE;
  DROP TABLE "_project_pages_v_blocks_form_newsletter_locales" CASCADE;
  DROP TABLE "_project_pages_v_blocks_logo_cloud1_images" CASCADE;
  DROP TABLE "_project_pages_v_blocks_logo_cloud1_images_locales" CASCADE;
  DROP TABLE "_project_pages_v_blocks_logo_cloud1" CASCADE;
  DROP TABLE "_project_pages_v_blocks_logo_cloud1_locales" CASCADE;
  DROP TABLE "_project_pages_v_blocks_carousel2" CASCADE;
  DROP TABLE "_project_pages_v_blocks_carousel2_locales" CASCADE;
  DROP TABLE "_project_pages_v_blocks_hero1_2_links" CASCADE;
  DROP TABLE "_project_pages_v_blocks_hero1_2" CASCADE;
  DROP TABLE "_project_pages_v_blocks_hero2_2_links" CASCADE;
  DROP TABLE "_project_pages_v_blocks_hero2_2" CASCADE;
  DROP TABLE "_project_pages_v_blocks_section_header_2" CASCADE;
  DROP TABLE "_project_pages_v_blocks_split_content_2" CASCADE;
  DROP TABLE "_project_pages_v_blocks_split_image_2" CASCADE;
  DROP TABLE "_project_pages_v_blocks_split_row_2" CASCADE;
  DROP TABLE "_project_pages_v_blocks_text_section_2" CASCADE;
  DROP TABLE "_project_pages_v_blocks_pictures_2_items" CASCADE;
  DROP TABLE "_project_pages_v_blocks_pictures_2" CASCADE;
  DROP TABLE "_project_pages_v_blocks_carousel1_2_images" CASCADE;
  DROP TABLE "_project_pages_v_blocks_carousel1_2" CASCADE;
  DROP TABLE "_project_pages_v_blocks_timeline_row_2_timelines" CASCADE;
  DROP TABLE "_project_pages_v_blocks_timeline_row_2" CASCADE;
  DROP TABLE "_project_pages_v_blocks_faqs_2_faqs" CASCADE;
  DROP TABLE "_project_pages_v_blocks_faqs_2" CASCADE;
  DROP TABLE "_project_pages_v_blocks_content_feed_2_kinds" CASCADE;
  DROP TABLE "_project_pages_v_blocks_content_feed_2_filters_regions" CASCADE;
  DROP TABLE "_project_pages_v_blocks_content_feed_2" CASCADE;
  DROP TABLE "_project_pages_v_blocks_key_figures_2_items" CASCADE;
  DROP TABLE "_project_pages_v_blocks_key_figures_2" CASCADE;
  DROP TABLE "_project_pages_v_blocks_chart_2_annotations" CASCADE;
  DROP TABLE "_project_pages_v_blocks_chart_2" CASCADE;
  DROP TABLE "_project_pages_v_blocks_data_table_2" CASCADE;
  DROP TABLE "_project_pages_v_blocks_events_calendar_2" CASCADE;
  DROP TABLE "_project_pages_v_blocks_people_widget_2" CASCADE;
  DROP TABLE "_project_pages_v_blocks_grid_card_2" CASCADE;
  DROP TABLE "_project_pages_v_blocks_grid_agenda_2" CASCADE;
  DROP TABLE "_project_pages_v_blocks_grid_news_2" CASCADE;
  DROP TABLE "_project_pages_v_blocks_grid_row_2" CASCADE;
  DROP TABLE "_project_pages_v_blocks_region_map_2" CASCADE;
  DROP TABLE "_project_pages_v_blocks_community_carousel_2" CASCADE;
  DROP TABLE "_project_pages_v_blocks_atlas_embed_2" CASCADE;
  DROP TABLE "_project_pages_v_blocks_cta1_2_links" CASCADE;
  DROP TABLE "_project_pages_v_blocks_cta1_2" CASCADE;
  DROP TABLE "_project_pages_v_blocks_submit_story_banner_2" CASCADE;
  DROP TABLE "_project_pages_v_blocks_form_newsletter_2" CASCADE;
  DROP TABLE "_project_pages_v_blocks_logo_cloud1_2_images" CASCADE;
  DROP TABLE "_project_pages_v_blocks_logo_cloud1_2" CASCADE;
  DROP TABLE "_project_pages_v_blocks_carousel2_2" CASCADE;
  DROP TABLE "_project_pages_v" CASCADE;
  DROP TABLE "_project_pages_v_locales" CASCADE;
  DROP TABLE "_project_pages_v_rels" CASCADE;
  ALTER TABLE "projects" DROP CONSTRAINT "projects_cover_image_asset_id_media_id_fk";
  
  ALTER TABLE "projects" DROP CONSTRAINT "projects_og_image_asset_id_media_id_fk";
  
  ALTER TABLE "projects_rels" DROP CONSTRAINT "projects_rels_case_studies_fk";
  
  ALTER TABLE "projects_rels" DROP CONSTRAINT "projects_rels_news_posts_fk";
  
  ALTER TABLE "projects_rels" DROP CONSTRAINT "projects_rels_events_fk";
  
  ALTER TABLE "projects_rels" DROP CONSTRAINT "projects_rels_lived_experiences_fk";
  
  ALTER TABLE "projects_rels" DROP CONSTRAINT "projects_rels_research_outputs_fk";
  
  ALTER TABLE "projects_rels" DROP CONSTRAINT "projects_rels_agendas_fk";
  
  ALTER TABLE "projects_rels" DROP CONSTRAINT "projects_rels_regional_communities_fk";
  
  ALTER TABLE "projects_rels" DROP CONSTRAINT "projects_rels_testimonials_fk";
  
  ALTER TABLE "news_posts_rels" DROP CONSTRAINT "news_posts_rels_projects_fk";
  
  ALTER TABLE "_news_posts_v_rels" DROP CONSTRAINT "_news_posts_v_rels_projects_fk";
  
  ALTER TABLE "events_rels" DROP CONSTRAINT "events_rels_projects_fk";
  
  ALTER TABLE "case_studies_rels" DROP CONSTRAINT "case_studies_rels_projects_fk";
  
  ALTER TABLE "_case_studies_v_rels" DROP CONSTRAINT "_case_studies_v_rels_projects_fk";
  
  ALTER TABLE "lived_experiences_rels" DROP CONSTRAINT "lived_experiences_rels_projects_fk";
  
  ALTER TABLE "_lived_experiences_v_rels" DROP CONSTRAINT "_lived_experiences_v_rels_projects_fk";
  
  ALTER TABLE "research_outputs_rels" DROP CONSTRAINT "research_outputs_rels_projects_fk";
  
  ALTER TABLE "agendas_rels" DROP CONSTRAINT "agendas_rels_projects_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_project_pages_fk";
  
  -- Hand-ordered (2026-11-20): the reverse of the up's enum swap, values carried back from "stage".
  DROP INDEX IF EXISTS "projects__status_idx";
  ALTER TABLE "projects" DROP COLUMN "_status";
  DROP TYPE "public"."enum_projects_status";
  CREATE TYPE "public"."enum_projects_status" AS ENUM('planning', 'active', 'completed', 'on-hold', 'cancelled');
  ALTER TABLE "projects" ADD COLUMN "status" "enum_projects_status" DEFAULT 'active';
  UPDATE "projects" SET "status" = "stage"::text::"enum_projects_status" WHERE "stage" IS NOT NULL;
  DROP INDEX "projects_cover_image_cover_image_asset_idx";
  DROP INDEX "projects_og_image_og_image_asset_idx";
  DROP INDEX "projects_rels_locale_idx";
  DROP INDEX "projects_rels_case_studies_id_idx";
  DROP INDEX "projects_rels_news_posts_id_idx";
  DROP INDEX "projects_rels_events_id_idx";
  DROP INDEX "projects_rels_lived_experiences_id_idx";
  DROP INDEX "projects_rels_research_outputs_id_idx";
  DROP INDEX "projects_rels_agendas_id_idx";
  DROP INDEX "projects_rels_regional_communities_id_idx";
  DROP INDEX "projects_rels_testimonials_id_idx";
  DROP INDEX "news_posts_rels_projects_id_idx";
  DROP INDEX "_news_posts_v_rels_projects_id_idx";
  DROP INDEX "events_rels_projects_id_idx";
  DROP INDEX "case_studies_rels_projects_id_idx";
  DROP INDEX "_case_studies_v_rels_projects_id_idx";
  DROP INDEX "lived_experiences_rels_projects_id_idx";
  DROP INDEX "_lived_experiences_v_rels_projects_id_idx";
  DROP INDEX "research_outputs_rels_projects_id_idx";
  DROP INDEX "agendas_rels_projects_id_idx";
  DROP INDEX "payload_locked_documents_rels_project_pages_id_idx";
  DROP INDEX "projects_rels_tags_id_idx";
  DROP INDEX "projects_rels_organizations_id_idx";
  ALTER TABLE "projects" ALTER COLUMN "slug" SET NOT NULL;
  ALTER TABLE "projects_locales" ALTER COLUMN "name" SET NOT NULL;
  CREATE INDEX "projects_rels_tags_id_idx" ON "projects_rels" USING btree ("tags_id");
  CREATE INDEX "projects_rels_organizations_id_idx" ON "projects_rels" USING btree ("organizations_id");
  ALTER TABLE "projects" DROP COLUMN "layout_per_language";
  ALTER TABLE "projects" DROP COLUMN "stage";
  ALTER TABLE "projects" DROP COLUMN "cover_image_asset_id";
  ALTER TABLE "projects" DROP COLUMN "og_image_asset_id";
  ALTER TABLE "projects" DROP COLUMN "noindex";
  ALTER TABLE "projects_locales" DROP COLUMN "cover_image_alt";
  ALTER TABLE "projects_locales" DROP COLUMN "meta_title";
  ALTER TABLE "projects_locales" DROP COLUMN "meta_description";
  ALTER TABLE "projects_locales" DROP COLUMN "og_image_alt";
  ALTER TABLE "projects_rels" DROP COLUMN "locale";
  ALTER TABLE "projects_rels" DROP COLUMN "case_studies_id";
  ALTER TABLE "projects_rels" DROP COLUMN "news_posts_id";
  ALTER TABLE "projects_rels" DROP COLUMN "events_id";
  ALTER TABLE "projects_rels" DROP COLUMN "lived_experiences_id";
  ALTER TABLE "projects_rels" DROP COLUMN "research_outputs_id";
  ALTER TABLE "projects_rels" DROP COLUMN "agendas_id";
  ALTER TABLE "projects_rels" DROP COLUMN "regional_communities_id";
  ALTER TABLE "projects_rels" DROP COLUMN "testimonials_id";
  ALTER TABLE "news_posts_rels" DROP COLUMN "projects_id";
  ALTER TABLE "_news_posts_v_rels" DROP COLUMN "projects_id";
  ALTER TABLE "events_rels" DROP COLUMN "projects_id";
  ALTER TABLE "case_studies_rels" DROP COLUMN "projects_id";
  ALTER TABLE "_case_studies_v_rels" DROP COLUMN "projects_id";
  ALTER TABLE "lived_experiences_rels" DROP COLUMN "projects_id";
  ALTER TABLE "_lived_experiences_v_rels" DROP COLUMN "projects_id";
  ALTER TABLE "research_outputs_rels" DROP COLUMN "projects_id";
  ALTER TABLE "agendas_rels" DROP COLUMN "projects_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "project_pages_id";
  DROP TYPE "public"."enum_projects_blocks_hero1_image_position";
  DROP TYPE "public"."enum_projects_blocks_section_header_section_width";
  DROP TYPE "public"."enum_projects_blocks_section_header_stack_align";
  DROP TYPE "public"."enum_projects_blocks_text_section_width";
  DROP TYPE "public"."enum_projects_blocks_pictures_layout";
  DROP TYPE "public"."enum_projects_blocks_carousel1_size";
  DROP TYPE "public"."enum_projects_blocks_carousel1_indicators";
  DROP TYPE "public"."enum_projects_blocks_content_feed_kinds";
  DROP TYPE "public"."enum_projects_blocks_content_feed_filters_filters_regions";
  DROP TYPE "public"."enum_projects_blocks_content_feed_fill";
  DROP TYPE "public"."enum_projects_blocks_content_feed_sort";
  DROP TYPE "public"."enum_projects_blocks_content_feed_layout";
  DROP TYPE "public"."enum_projects_blocks_chart_chart_type";
  DROP TYPE "public"."enum_projects_blocks_people_widget_region";
  DROP TYPE "public"."enum_projects_blocks_grid_row_mode";
  DROP TYPE "public"."enum_projects_blocks_grid_row_grid_columns";
  DROP TYPE "public"."enum_projects_blocks_grid_row_card_variant";
  DROP TYPE "public"."enum_projects_blocks_community_carousel_speed";
  DROP TYPE "public"."enum_projects_blocks_atlas_embed_region";
  DROP TYPE "public"."enum_projects_blocks_cta1_section_width";
  DROP TYPE "public"."enum_projects_blocks_cta1_stack_align";
  DROP TYPE "public"."enum_projects_blocks_logo_cloud1_images_org_type";
  DROP TYPE "public"."enum_projects_blocks_logo_cloud1_layout";
  DROP TYPE "public"."enum_projects_blocks_logo_cloud1_motion_speed";
  DROP TYPE "public"."enum_projects_blocks_hero1_2_image_position";
  DROP TYPE "public"."enum_projects_blocks_section_header_2_section_width";
  DROP TYPE "public"."enum_projects_blocks_section_header_2_stack_align";
  DROP TYPE "public"."enum_projects_blocks_text_section_2_width";
  DROP TYPE "public"."enum_projects_blocks_pictures_2_layout";
  DROP TYPE "public"."enum_projects_blocks_carousel1_2_size";
  DROP TYPE "public"."enum_projects_blocks_carousel1_2_indicators";
  DROP TYPE "public"."enum_projects_blocks_content_feed_2_kinds";
  DROP TYPE "public"."enum_projects_blocks_content_feed_2_filters_filters_regions";
  DROP TYPE "public"."enum_projects_blocks_content_feed_2_fill";
  DROP TYPE "public"."enum_projects_blocks_content_feed_2_sort";
  DROP TYPE "public"."enum_projects_blocks_content_feed_2_layout";
  DROP TYPE "public"."enum_projects_blocks_chart_2_chart_type";
  DROP TYPE "public"."enum_projects_blocks_people_widget_2_region";
  DROP TYPE "public"."enum_projects_blocks_grid_row_2_mode";
  DROP TYPE "public"."enum_projects_blocks_grid_row_2_grid_columns";
  DROP TYPE "public"."enum_projects_blocks_grid_row_2_card_variant";
  DROP TYPE "public"."enum_projects_blocks_community_carousel_2_speed";
  DROP TYPE "public"."enum_projects_blocks_atlas_embed_2_region";
  DROP TYPE "public"."enum_projects_blocks_cta1_2_section_width";
  DROP TYPE "public"."enum_projects_blocks_cta1_2_stack_align";
  DROP TYPE "public"."enum_projects_blocks_logo_cloud1_2_images_org_type";
  DROP TYPE "public"."enum_projects_blocks_logo_cloud1_2_layout";
  DROP TYPE "public"."enum_projects_blocks_logo_cloud1_2_motion_speed";
  DROP TYPE "public"."enum_projects_regions";
  DROP TYPE "public"."enum_projects_stage";
  DROP TYPE "public"."enum__projects_v_blocks_hero1_image_position";
  DROP TYPE "public"."enum__projects_v_blocks_section_header_section_width";
  DROP TYPE "public"."enum__projects_v_blocks_section_header_stack_align";
  DROP TYPE "public"."enum__projects_v_blocks_text_section_width";
  DROP TYPE "public"."enum__projects_v_blocks_pictures_layout";
  DROP TYPE "public"."enum__projects_v_blocks_carousel1_size";
  DROP TYPE "public"."enum__projects_v_blocks_carousel1_indicators";
  DROP TYPE "public"."enum__projects_v_blocks_content_feed_kinds";
  DROP TYPE "public"."enum__projects_v_blocks_content_feed_filters_filters_regions";
  DROP TYPE "public"."enum__projects_v_blocks_content_feed_fill";
  DROP TYPE "public"."enum__projects_v_blocks_content_feed_sort";
  DROP TYPE "public"."enum__projects_v_blocks_content_feed_layout";
  DROP TYPE "public"."enum__projects_v_blocks_chart_chart_type";
  DROP TYPE "public"."enum__projects_v_blocks_people_widget_region";
  DROP TYPE "public"."enum__projects_v_blocks_grid_row_mode";
  DROP TYPE "public"."enum__projects_v_blocks_grid_row_grid_columns";
  DROP TYPE "public"."enum__projects_v_blocks_grid_row_card_variant";
  DROP TYPE "public"."enum__projects_v_blocks_community_carousel_speed";
  DROP TYPE "public"."enum__projects_v_blocks_atlas_embed_region";
  DROP TYPE "public"."enum__projects_v_blocks_cta1_section_width";
  DROP TYPE "public"."enum__projects_v_blocks_cta1_stack_align";
  DROP TYPE "public"."enum__projects_v_blocks_logo_cloud1_images_org_type";
  DROP TYPE "public"."enum__projects_v_blocks_logo_cloud1_layout";
  DROP TYPE "public"."enum__projects_v_blocks_logo_cloud1_motion_speed";
  DROP TYPE "public"."enum__projects_v_blocks_hero1_2_image_position";
  DROP TYPE "public"."enum__projects_v_blocks_section_header_2_section_width";
  DROP TYPE "public"."enum__projects_v_blocks_section_header_2_stack_align";
  DROP TYPE "public"."enum__projects_v_blocks_text_section_2_width";
  DROP TYPE "public"."enum__projects_v_blocks_pictures_2_layout";
  DROP TYPE "public"."enum__projects_v_blocks_carousel1_2_size";
  DROP TYPE "public"."enum__projects_v_blocks_carousel1_2_indicators";
  DROP TYPE "public"."enum__projects_v_blocks_content_feed_2_kinds";
  DROP TYPE "public"."enum__projects_v_blocks_content_feed_2_filters_filters_regions";
  DROP TYPE "public"."enum__projects_v_blocks_content_feed_2_fill";
  DROP TYPE "public"."enum__projects_v_blocks_content_feed_2_sort";
  DROP TYPE "public"."enum__projects_v_blocks_content_feed_2_layout";
  DROP TYPE "public"."enum__projects_v_blocks_chart_2_chart_type";
  DROP TYPE "public"."enum__projects_v_blocks_people_widget_2_region";
  DROP TYPE "public"."enum__projects_v_blocks_grid_row_2_mode";
  DROP TYPE "public"."enum__projects_v_blocks_grid_row_2_grid_columns";
  DROP TYPE "public"."enum__projects_v_blocks_grid_row_2_card_variant";
  DROP TYPE "public"."enum__projects_v_blocks_community_carousel_2_speed";
  DROP TYPE "public"."enum__projects_v_blocks_atlas_embed_2_region";
  DROP TYPE "public"."enum__projects_v_blocks_cta1_2_section_width";
  DROP TYPE "public"."enum__projects_v_blocks_cta1_2_stack_align";
  DROP TYPE "public"."enum__projects_v_blocks_logo_cloud1_2_images_org_type";
  DROP TYPE "public"."enum__projects_v_blocks_logo_cloud1_2_layout";
  DROP TYPE "public"."enum__projects_v_blocks_logo_cloud1_2_motion_speed";
  DROP TYPE "public"."enum__projects_v_version_regions";
  DROP TYPE "public"."enum__projects_v_version_type";
  DROP TYPE "public"."enum__projects_v_version_stage";
  DROP TYPE "public"."enum__projects_v_version_status";
  DROP TYPE "public"."enum__projects_v_published_locale";
  DROP TYPE "public"."enum_project_pages_blocks_hero1_image_position";
  DROP TYPE "public"."enum_project_pages_blocks_section_header_section_width";
  DROP TYPE "public"."enum_project_pages_blocks_section_header_stack_align";
  DROP TYPE "public"."enum_project_pages_blocks_text_section_width";
  DROP TYPE "public"."enum_project_pages_blocks_pictures_layout";
  DROP TYPE "public"."enum_project_pages_blocks_carousel1_size";
  DROP TYPE "public"."enum_project_pages_blocks_carousel1_indicators";
  DROP TYPE "public"."enum_project_pages_blocks_content_feed_kinds";
  DROP TYPE "public"."enum_project_pages_blocks_content_feed_filters_filters_regions";
  DROP TYPE "public"."enum_project_pages_blocks_content_feed_fill";
  DROP TYPE "public"."enum_project_pages_blocks_content_feed_sort";
  DROP TYPE "public"."enum_project_pages_blocks_content_feed_layout";
  DROP TYPE "public"."enum_project_pages_blocks_chart_chart_type";
  DROP TYPE "public"."enum_project_pages_blocks_people_widget_region";
  DROP TYPE "public"."enum_project_pages_blocks_grid_row_mode";
  DROP TYPE "public"."enum_project_pages_blocks_grid_row_grid_columns";
  DROP TYPE "public"."enum_project_pages_blocks_grid_row_card_variant";
  DROP TYPE "public"."enum_project_pages_blocks_community_carousel_speed";
  DROP TYPE "public"."enum_project_pages_blocks_atlas_embed_region";
  DROP TYPE "public"."enum_project_pages_blocks_cta1_section_width";
  DROP TYPE "public"."enum_project_pages_blocks_cta1_stack_align";
  DROP TYPE "public"."enum_project_pages_blocks_logo_cloud1_images_org_type";
  DROP TYPE "public"."enum_project_pages_blocks_logo_cloud1_layout";
  DROP TYPE "public"."enum_project_pages_blocks_logo_cloud1_motion_speed";
  DROP TYPE "public"."enum_project_pages_blocks_hero1_2_image_position";
  DROP TYPE "public"."enum_project_pages_blocks_section_header_2_section_width";
  DROP TYPE "public"."enum_project_pages_blocks_section_header_2_stack_align";
  DROP TYPE "public"."enum_project_pages_blocks_text_section_2_width";
  DROP TYPE "public"."enum_project_pages_blocks_pictures_2_layout";
  DROP TYPE "public"."enum_project_pages_blocks_carousel1_2_size";
  DROP TYPE "public"."enum_project_pages_blocks_carousel1_2_indicators";
  DROP TYPE "public"."enum_project_pages_blocks_content_feed_2_kinds";
  DROP TYPE "public"."enum_project_pages_blocks_content_feed_2_filters_f_kyys80";
  DROP TYPE "public"."enum_project_pages_blocks_content_feed_2_fill";
  DROP TYPE "public"."enum_project_pages_blocks_content_feed_2_sort";
  DROP TYPE "public"."enum_project_pages_blocks_content_feed_2_layout";
  DROP TYPE "public"."enum_project_pages_blocks_chart_2_chart_type";
  DROP TYPE "public"."enum_project_pages_blocks_people_widget_2_region";
  DROP TYPE "public"."enum_project_pages_blocks_grid_row_2_mode";
  DROP TYPE "public"."enum_project_pages_blocks_grid_row_2_grid_columns";
  DROP TYPE "public"."enum_project_pages_blocks_grid_row_2_card_variant";
  DROP TYPE "public"."enum_project_pages_blocks_community_carousel_2_speed";
  DROP TYPE "public"."enum_project_pages_blocks_atlas_embed_2_region";
  DROP TYPE "public"."enum_project_pages_blocks_cta1_2_section_width";
  DROP TYPE "public"."enum_project_pages_blocks_cta1_2_stack_align";
  DROP TYPE "public"."enum_project_pages_blocks_logo_cloud1_2_images_org_type";
  DROP TYPE "public"."enum_project_pages_blocks_logo_cloud1_2_layout";
  DROP TYPE "public"."enum_project_pages_blocks_logo_cloud1_2_motion_speed";
  DROP TYPE "public"."enum_project_pages_status";
  DROP TYPE "public"."enum__project_pages_v_blocks_hero1_image_position";
  DROP TYPE "public"."enum__project_pages_v_blocks_section_header_section_width";
  DROP TYPE "public"."enum__project_pages_v_blocks_section_header_stack_align";
  DROP TYPE "public"."enum__project_pages_v_blocks_text_section_width";
  DROP TYPE "public"."enum__project_pages_v_blocks_pictures_layout";
  DROP TYPE "public"."enum__project_pages_v_blocks_carousel1_size";
  DROP TYPE "public"."enum__project_pages_v_blocks_carousel1_indicators";
  DROP TYPE "public"."enum__project_pages_v_blocks_content_feed_kinds";
  DROP TYPE "public"."enum__project_pages_v_blocks_content_feed_filters__8rrm6l";
  DROP TYPE "public"."enum__project_pages_v_blocks_content_feed_fill";
  DROP TYPE "public"."enum__project_pages_v_blocks_content_feed_sort";
  DROP TYPE "public"."enum__project_pages_v_blocks_content_feed_layout";
  DROP TYPE "public"."enum__project_pages_v_blocks_chart_chart_type";
  DROP TYPE "public"."enum__project_pages_v_blocks_people_widget_region";
  DROP TYPE "public"."enum__project_pages_v_blocks_grid_row_mode";
  DROP TYPE "public"."enum__project_pages_v_blocks_grid_row_grid_columns";
  DROP TYPE "public"."enum__project_pages_v_blocks_grid_row_card_variant";
  DROP TYPE "public"."enum__project_pages_v_blocks_community_carousel_speed";
  DROP TYPE "public"."enum__project_pages_v_blocks_atlas_embed_region";
  DROP TYPE "public"."enum__project_pages_v_blocks_cta1_section_width";
  DROP TYPE "public"."enum__project_pages_v_blocks_cta1_stack_align";
  DROP TYPE "public"."enum__project_pages_v_blocks_logo_cloud1_images_org_type";
  DROP TYPE "public"."enum__project_pages_v_blocks_logo_cloud1_layout";
  DROP TYPE "public"."enum__project_pages_v_blocks_logo_cloud1_motion_speed";
  DROP TYPE "public"."enum__project_pages_v_blocks_hero1_2_image_position";
  DROP TYPE "public"."enum__project_pages_v_blocks_section_header_2_section_width";
  DROP TYPE "public"."enum__project_pages_v_blocks_section_header_2_stack_align";
  DROP TYPE "public"."enum__project_pages_v_blocks_text_section_2_width";
  DROP TYPE "public"."enum__project_pages_v_blocks_pictures_2_layout";
  DROP TYPE "public"."enum__project_pages_v_blocks_carousel1_2_size";
  DROP TYPE "public"."enum__project_pages_v_blocks_carousel1_2_indicators";
  DROP TYPE "public"."enum__project_pages_v_blocks_content_feed_2_kinds";
  DROP TYPE "public"."enum__project_pages_v_blocks_content_feed_2_filter_1gdyoyg";
  DROP TYPE "public"."enum__project_pages_v_blocks_content_feed_2_fill";
  DROP TYPE "public"."enum__project_pages_v_blocks_content_feed_2_sort";
  DROP TYPE "public"."enum__project_pages_v_blocks_content_feed_2_layout";
  DROP TYPE "public"."enum__project_pages_v_blocks_chart_2_chart_type";
  DROP TYPE "public"."enum__project_pages_v_blocks_people_widget_2_region";
  DROP TYPE "public"."enum__project_pages_v_blocks_grid_row_2_mode";
  DROP TYPE "public"."enum__project_pages_v_blocks_grid_row_2_grid_columns";
  DROP TYPE "public"."enum__project_pages_v_blocks_grid_row_2_card_variant";
  DROP TYPE "public"."enum__project_pages_v_blocks_community_carousel_2_speed";
  DROP TYPE "public"."enum__project_pages_v_blocks_atlas_embed_2_region";
  DROP TYPE "public"."enum__project_pages_v_blocks_cta1_2_section_width";
  DROP TYPE "public"."enum__project_pages_v_blocks_cta1_2_stack_align";
  DROP TYPE "public"."enum__project_pages_v_blocks_logo_cloud1_2_images_org_type";
  DROP TYPE "public"."enum__project_pages_v_blocks_logo_cloud1_2_layout";
  DROP TYPE "public"."enum__project_pages_v_blocks_logo_cloud1_2_motion_speed";
  DROP TYPE "public"."enum__project_pages_v_version_status";
  DROP TYPE "public"."enum__project_pages_v_published_locale";`)
}
