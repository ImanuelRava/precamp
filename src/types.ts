export type PaperCode = 'A' | 'B' | 'C' | 'D' | 'E' | 'F';

export type DifficultyLevel = 'Foundation' | 'Intermediate' | 'Challenge';

export type DiagramId =
  | 'paperA_blocks'
  | 'paperA_triangle_dots'
  | 'paperA_grid_avoid'
  | 'paperA_grid_pass'
  | 'paperA_cube_missing_corner'
  | 'paperA_cube_tunnel'
  | 'paperA_u_notch'
  | 'paperA_bisect_rect'
  | 'paperA_three_squares_row'
  | 'paperA_square_3x3'
  | 'paperA_rect_2to1'
  | 'paperA_area_24_rect'
  | 'paperA_square_5strips'
  | 'paperA_overlap_squares'
  | 'paperB_grid_rect'
  | 'paperB_paths'
  | 'paperB_square_p36'
  | 'paperB_log_cuts'
  | 'paperB_plus_shape'
  | 'paperB_nested_squares'
  | 'paperB_u_cut_both'
  | 'paperB_four_rects'
  | 'paperB_staircase_5'
  | 'paperB_right_angle_split'
  | 'paperB_cube_4x4_cutout'
  | 'paperB_cube_4x4_tunnels'
  | 'paperB_painted_cube_4x4'
  | 'paperB_grid_4x3'
  | 'paperB_grid_avoid_two'
  | 'paperB_grid_pass_avoid'
  | 'paperB_grid_squares_4x4'
  | 'paperB_triangle_ext_angle'
  | 'paperB_parallel_zigzag'
  | 'paperB_venn_2set'
  | 'paperB_venn_only'
  | 'paperB_venn_3set'
  | 'paperB_split_rect_perim'
  | 'paperB_rotated_square'
  | 'paperB_bowtie_angles'
  | 'paperB_grid_4x4_diag'
  | 'paperC_shaded_square'
  | 'paperC_angle_lines'
  | 'paperC_rect_percent'
  | 'paperC_isosceles_chain'
  | 'paperC_semicircle_composite'
  | 'paperC_leaf_square'
  | 'paperC_semicircle_perim'
  | 'paperC_inscribed_circle'
  | 'paperC_quad_area_ratio'
  | 'paperC_extended_triangle'
  | 'paperC_magic_square'
  | 'paperC_rect_points'
  | 'paperC_grid_3x3_tri'
  | 'paperD_chord_circle'
  | 'paperD_right_triangle'
  | 'paperD_dodecagon'
  | 'paperD_pentagon_square'
  | 'paperD_similarity_square'
  | 'paperD_trapezoid_ratio'
  | 'paperD_circle_tangent_sector'
  | 'paperD_cylinder_prism_3d'
  | 'paperD_trig_right_tri'
  | 'paperD_square_equilateral'
  | 'paperD_cube_ant_path'
  | 'paperD_incenter_circle'
  | 'paperD_dyck_grid_5x5'
  | 'paperD_wheel_w6'
  | 'paperD_board_tiling_2x8'
  | 'paperD_decagon_quad'
  | 'paperE_cyclic_angle'
  | 'paperE_isosceles_trapezium'
  | 'paperE_rect_fold'
  | 'paperE_square_congruence'
  | 'paperE_trig_identity'
  | 'paperE_intersecting_circles'
  | 'paperE_triangle_similarity'
  | 'paperE_trig_quad'
  | 'paperF_pyramid_3d'
  | 'paperF_pyramid_height'
  | 'paperF_ptolemy_cyclic'
  | 'paperF_cyclic_perp'
  | 'paperF_secants_circle'
  | 'paperF_tangent_circles'
  | 'paperF_chord_tangent'
  | 'paperF_angle_bisector'
  | 'paperF_trig_tri'
  | 'paperF_circle_chords'
  | 'paperF_euler_house'
  | 'paperF_cube_paths';

export interface Question {
  id: string;
  paper: PaperCode;
  topic: string;
  difficulty: DifficultyLevel;
  prompt: string;
  /** Display answer rendered with LaTeX (KaTeX) in the diagnostic report */
  answer: string;
  /** One or more accepted plain-text, fraction, or numeric equivalents for auto-grading */
  acceptedAnswers: string[];
  /** Optional unit label displayed beside the input box (e.g. "cm", "cm²", "°") */
  unit?: string;
  /** Optional short format guidance shown beneath the input */
  answerHint?: string;
  solution: string;
  diagramId?: DiagramId;
}

export interface RenderedQuestion {
  id: string;
  paper: PaperCode;
  topic: string;
  difficulty: DifficultyLevel;
  prompt: string;
  answer: string;
  acceptedAnswers: string[];
  unit?: string;
  answerHint?: string;
  solution: string;
  diagramId?: DiagramId;
}

export interface PaperMeta {
  code: PaperCode;
  title: string;
  grades: string;
  questionCount: number;
  description: string;
  topics: {
    name: string;
    focusAdvice: string;
  }[];
}

export interface StudentRecord {
  email: string;
  name: string;
  paper: PaperCode;
  grade: string;
  cohort?: string;
  variantLabel?: string;
  /** Optional explicit question IDs to lock a hand-picked worksheet for this student */
  customQuestionIds?: string[];
  /** Optional per-student focus note shown before starting */
  note?: string;
}

export interface SavedSession {
  email: string;
  paper: PaperCode;
  questionIds: string[];
  answers: Record<string, string>; // questionId -> student's typed answer string
  flaggedIds: string[];
  currentIndex: number;
  startedAt: string;
  updatedAt: string;
}

export interface TopicDiagnostic {
  topic: string;
  correct: number;
  total: number;
  unanswered: number;
  accuracy: number; // 0..100
  status: 'Mastered' | 'Developing' | 'Needs Focus';
  focusAdvice: string;
}

export interface QuestionReviewItem {
  number: number;
  question: RenderedQuestion;
  studentAnswer: string;
  isCorrect: boolean;
  isFlagged: boolean;
}

export interface DiagnosticReport {
  attemptId: string;
  email: string;
  studentName: string;
  grade: string;
  paper: PaperCode;
  paperTitle: string;
  gradesBand: string;
  submittedAt: string;
  score: number;
  totalQuestions: number;
  accuracy: number;
  unansweredCount: number;
  weakestTopics: TopicDiagnostic[];
  topicBreakdown: TopicDiagnostic[];
  reviewItems: QuestionReviewItem[];
  variantCode: string;
}

export type AppView = 'portal' | 'briefing' | 'worksheet' | 'report';
