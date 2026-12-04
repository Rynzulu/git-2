import { o as __toESM } from "./rolldown-runtime-CEgmsyvS.js";
import { s as Trash2 } from "./PrintableReportCardModal-CJtXEqbD.js";
import { t as Check } from "./check-BhkD4tD5.js";
import { h as Clock, i as PdfDocumentPreviewModal, l as Pen, o as SyllabusToTestModal, p as FileCheck } from "./SchoolCalendarModule-BALfPMxe.js";
import { n as Plus } from "./refresh-cw-D_vxdkZ_.js";
import { t as Sparkles } from "./sparkles-nVEZG0Po.js";
import { B as createLucideIcon, Ct as require_react, F as BookOpen, G as dbStore, H as require_jsx_runtime, S as FileText, V as useAuth, d as Send, f as Search, k as CircleCheck, n as X, s as Upload, w as Eye } from "./index-C2X0msmY.js";
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Paperclip = createLucideIcon("paperclip", [["path", {
	d: "m16 6-8.414 8.586a2 2 0 0 0 2.829 2.829l8.414-8.586a4 4 0 1 0-5.657-5.657l-8.379 8.551a6 6 0 1 0 8.485 8.485l8.379-8.551",
	key: "1miecu"
}]]);
//#endregion
//#region src/components/materials/LearningMaterialsModule.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var LearningMaterialsModule = ({ forcedRole, studentId, classId, subjectFilter }) => {
	const { currentRole, currentUser, teacherProfile, studentProfile } = useAuth();
	const effectiveRole = forcedRole || (currentRole === "superadmin" || currentRole === "headteacher" || currentRole === "deputy_headteacher" || currentRole === "senior_teacher" ? "admin" : currentRole);
	const getScopedClasses = () => effectiveRole === "teacher" ? teacherProfile ? dbStore.getTeacherClasses(teacherProfile.teacher_id) : [] : dbStore.getClasses();
	const getScopedStudents = () => effectiveRole === "teacher" ? teacherProfile ? dbStore.getTeacherStudents(teacherProfile.teacher_id) : [] : dbStore.getStudents();
	const [materials, setMaterials] = (0, import_react.useState)(() => dbStore.getLearningMaterials());
	const [submissions, setSubmissions] = (0, import_react.useState)(() => dbStore.getHomeworkSubmissions());
	const [classes, setClasses] = (0, import_react.useState)(getScopedClasses);
	const [subjects, setSubjects] = (0, import_react.useState)(() => dbStore.getSubjects());
	const [students, setStudents] = (0, import_react.useState)(getScopedStudents);
	const systemInfo = dbStore.getSystemInfo();
	const lastActiveTermRef = (0, import_react.useRef)(dbStore.getCurrentTerm());
	const [selectedTermFilter, setSelectedTermFilter] = (0, import_react.useState)(() => dbStore.getCurrentTerm());
	(0, import_react.useEffect)(() => {
		const unsub = dbStore.subscribe(() => {
			const nextActive = dbStore.getCurrentTerm();
			if (nextActive !== lastActiveTermRef.current) {
				setSelectedTermFilter((prev) => prev !== "all" && dbStore.normalizeTermKey(prev) === dbStore.normalizeTermKey(lastActiveTermRef.current) ? nextActive : prev);
				lastActiveTermRef.current = nextActive;
			}
			setMaterials(dbStore.getLearningMaterials());
			setSubmissions(dbStore.getHomeworkSubmissions());
			const nextClasses = getScopedClasses();
			setClasses(nextClasses);
			setSubjects(dbStore.getSubjects());
			setStudents(getScopedStudents());
			setSelectedClassId((prev) => prev !== "all" && nextClasses.length > 0 && !nextClasses.some((c) => c.class_id === prev) ? nextClasses[0].class_id : prev);
		});
		return () => unsub();
	}, [effectiveRole, teacherProfile?.teacher_id]);
	const [typeFilter, setTypeFilter] = (0, import_react.useState)("all");
	const [selectedClassId, setSelectedClassId] = (0, import_react.useState)(() => {
		if (classId && (effectiveRole !== "teacher" || teacherProfile && dbStore.canTeacherAccessClass(teacherProfile.teacher_id, classId))) return classId;
		return "all";
	});
	const [selectedSubject, setSelectedSubject] = (0, import_react.useState)(subjectFilter || "all");
	const [searchQuery, setSearchQuery] = (0, import_react.useState)("");
	const [statusFilter, setStatusFilter] = (0, import_react.useState)("all");
	const [previewMaterial, setPreviewMaterial] = (0, import_react.useState)(null);
	const [syllabusTestTarget, setSyllabusTestTarget] = (0, import_react.useState)(null);
	const [showPostModal, setShowPostModal] = (0, import_react.useState)(false);
	const [editingMaterial, setEditingMaterial] = (0, import_react.useState)(null);
	const [postTitle, setPostTitle] = (0, import_react.useState)("");
	const [postType, setPostType] = (0, import_react.useState)("homework");
	const [postSubject, setPostSubject] = (0, import_react.useState)(teacherProfile?.subject || "MATHEMATICS");
	const [postClassId, setPostClassId] = (0, import_react.useState)(classes[0]?.class_id || 0);
	const [postExtraClassIds, setPostExtraClassIds] = (0, import_react.useState)([]);
	const [postDueDate, setPostDueDate] = (0, import_react.useState)("");
	const [postMaxPoints, setPostMaxPoints] = (0, import_react.useState)("25");
	const [postDescription, setPostDescription] = (0, import_react.useState)("");
	const [postAttachmentName, setPostAttachmentName] = (0, import_react.useState)("");
	const [postAttachmentSize, setPostAttachmentSize] = (0, import_react.useState)("");
	const [postAttachmentData, setPostAttachmentData] = (0, import_react.useState)("");
	const [reviewMaterial, setReviewMaterial] = (0, import_react.useState)(null);
	const [selectedSubmissionToGrade, setSelectedSubmissionToGrade] = (0, import_react.useState)(null);
	const [gradeInput, setGradeInput] = (0, import_react.useState)("");
	const [scoreInput, setScoreInput] = (0, import_react.useState)("");
	const [feedbackInput, setFeedbackInput] = (0, import_react.useState)("");
	const [showSubmitModal, setShowSubmitModal] = (0, import_react.useState)(false);
	const [submittingMaterial, setSubmittingMaterial] = (0, import_react.useState)(null);
	const [studentTextAnswer, setStudentTextAnswer] = (0, import_react.useState)("");
	const [studentFileName, setStudentFileName] = (0, import_react.useState)("");
	const [studentFileSize, setStudentFileSize] = (0, import_react.useState)("");
	const [studentFileData, setStudentFileData] = (0, import_react.useState)("");
	const [toastMessage, setToastMessage] = (0, import_react.useState)(null);
	const showToast = (msg) => {
		setToastMessage(msg);
		setTimeout(() => setToastMessage(null), 3500);
	};
	const fileInputRef = (0, import_react.useRef)(null);
	const studentFileInputRef = (0, import_react.useRef)(null);
	const currentStudent = (0, import_react.useMemo)(() => {
		if (studentId) return students.find((s) => s.student_id === studentId);
		if (studentProfile) return studentProfile;
		if (effectiveRole === "student") return students[0];
	}, [
		studentId,
		studentProfile,
		students,
		effectiveRole
	]);
	const handleFileUpload = (e) => {
		const file = e.target.files?.[0];
		if (!file) return;
		const sizeFormatted = file.size > 1048576 ? `${(file.size / 1048576).toFixed(1)} MB` : `${Math.round(file.size / 1024)} KB`;
		setPostAttachmentName(file.name);
		setPostAttachmentSize(sizeFormatted);
		const reader = new FileReader();
		reader.onload = () => {
			setPostAttachmentData(reader.result);
			showToast(`Attached document "${file.name}" (${sizeFormatted}) successfully.`);
		};
		reader.readAsDataURL(file);
	};
	const handleStudentFileUpload = (e) => {
		const file = e.target.files?.[0];
		if (!file) return;
		const sizeFormatted = file.size > 1048576 ? `${(file.size / 1048576).toFixed(1)} MB` : `${Math.round(file.size / 1024)} KB`;
		setStudentFileName(file.name);
		setStudentFileSize(sizeFormatted);
		const reader = new FileReader();
		reader.onload = () => {
			setStudentFileData(reader.result);
			showToast(`Attached assignment file "${file.name}" (${sizeFormatted}).`);
		};
		reader.readAsDataURL(file);
	};
	const applyTemplate = (templateKey) => {
		if (templateKey === "math") {
			setPostTitle("Algebra & Quadratic Functions Mastery Problem Set");
			setPostType("homework");
			setPostSubject("MATHEMATICS");
			setPostMaxPoints("25");
			const d = /* @__PURE__ */ new Date();
			d.setDate(d.getDate() + 5);
			setPostDueDate(d.toISOString().split("T")[0]);
			setPostAttachmentName("Math_Form2_Quadratic_Exercise.pdf");
			setPostAttachmentSize("1.6 MB");
			setPostDescription("1. Factorize completely: 2x² + 7x + 3 = 0.\n2. Use the quadratic formula to solve: 3x² - 5x - 2 = 0 to 2 decimal places.\n3. Plot the parabola y = x² - 4x + 3 and state the line of symmetry and minimum turning point.\n4. Show all working steps clearly. Neat handwriting required.");
		} else if (templateKey === "bio") {
			setPostTitle("Cell Biology & Plant Tissue Histology Revision Summary");
			setPostType("notes");
			setPostSubject("BIOLOGY");
			setPostAttachmentName("Biology_Histology_Comprehensive_Notes.pdf");
			setPostAttachmentSize("3.2 MB");
			setPostDescription("High-yield illustrated summary notes covering:\n- Structural comparison of plant and animal cell organelles under electron microscopy.\n- Mechanism of passive diffusion, facilitated transport, and active ATP ion pumps.\n- Xylem tracheids and phloem sieve tube transpirational pull dynamics.\n- Review before terminal examinations.");
		} else if (templateKey === "physics") {
			setPostTitle("Optics, Ray Diagrams & Refraction Specimen Past Paper (2025)");
			setPostType("past_paper");
			setPostSubject("PHYSICS");
			setPostAttachmentName("Physics_Optics_Paper2_Specimen_2025.pdf");
			setPostAttachmentSize("2.8 MB");
			setPostDescription("Official specimen examination paper for national syllabus preparation:\n- Section A: Multiple choice ray tracing and Snell’s Law index calculations.\n- Section B: Step-by-step lens formula problem calculations (1/f = 1/u + 1/v).\n- Section C: Critical angle and total internal reflection fiber optic applications.\nComplete with full mark scheme.");
		} else {
			setPostTitle("English Language: Formal Expository Essay Architecture");
			setPostType("document");
			setPostSubject("ENGLISH LANGUAGE");
			setPostAttachmentName("English_Expository_Writing_Guide.pdf");
			setPostAttachmentSize("1.4 MB");
			setPostDescription("Step-by-step guidance handout on:\n- Formulating an unambiguous, argumentative thesis statement in the introductory paragraph.\n- Cohesive paragraph linking using discourse markers (Furthermore, Conversely, Consequently).\n- Evidential backing and maintaining formal scholarly register.\n- Common errors in subject-verb agreement and dangling modifiers.");
		}
	};
	const handleOpenCreateModal = () => {
		setEditingMaterial(null);
		setPostTitle("");
		setPostType("homework");
		setPostSubject(teacherProfile?.subject || "MATHEMATICS");
		const initClassId = classes[0]?.class_id || 1;
		setPostClassId(initClassId);
		setPostExtraClassIds([initClassId]);
		const d = /* @__PURE__ */ new Date();
		d.setDate(d.getDate() + 7);
		setPostDueDate(d.toISOString().split("T")[0]);
		setPostMaxPoints("20");
		setPostDescription("");
		setPostAttachmentName("");
		setPostAttachmentSize("");
		setPostAttachmentData("");
		setShowPostModal(true);
	};
	const handleOpenEditModal = (mat) => {
		setEditingMaterial(mat);
		setPostTitle(mat.title);
		setPostType(mat.type);
		setPostSubject(mat.subject);
		setPostClassId(mat.class_id);
		const existingAtt = dbStore.getGradeResourceAttachments({
			resourceId: mat.material_id,
			sourceKind: "learning_material"
		}).map((a) => a.class_id);
		setPostExtraClassIds(existingAtt.length > 0 ? existingAtt : [mat.class_id]);
		setPostDueDate(mat.due_date || "");
		setPostMaxPoints(mat.max_points ? String(mat.max_points) : "20");
		setPostDescription(mat.description);
		setPostAttachmentName(mat.attachment_name || "");
		setPostAttachmentSize(mat.attachment_size || "");
		setPostAttachmentData(mat.attachment_data || "");
		setShowPostModal(true);
	};
	const handleSaveMaterial = (e) => {
		e.preventDefault();
		if (!postTitle.trim()) {
			showToast("Please provide a title for the material.");
			return;
		}
		const targetClass = classes.find((c) => c.class_id === postClassId);
		const targetClassName = targetClass ? `${targetClass.class_name} ${targetClass.section}`.trim() : "Enrolled Class";
		const actorName = teacherProfile ? `${teacherProfile.first_name} ${teacherProfile.last_name}` : currentUser?.username ? currentUser.username.toUpperCase() : "Subject Instructor";
		let savedId = editingMaterial?.material_id || "";
		if (editingMaterial) {
			dbStore.updateLearningMaterial(editingMaterial.material_id, {
				title: postTitle.trim(),
				type: postType,
				subject: postSubject,
				class_id: postClassId,
				class_name: targetClassName,
				due_date: postType === "homework" ? postDueDate : void 0,
				max_points: postType === "homework" ? Number(postMaxPoints) || 20 : void 0,
				description: postDescription.trim(),
				attachment_name: postAttachmentName.trim() || `${postTitle.replace(/\s+/g, "_")}.pdf`,
				attachment_size: postAttachmentSize || "1.5 MB",
				attachment_data: postAttachmentData || void 0,
				attachment_type: "application/pdf"
			});
			savedId = editingMaterial.material_id;
			showToast(`Learning material "${postTitle}" successfully updated.`);
		} else {
			const teacherId = teacherProfile?.teacher_id || 1;
			savedId = dbStore.addLearningMaterial({
				title: postTitle.trim(),
				type: postType,
				subject: postSubject,
				class_id: postClassId,
				class_name: targetClassName,
				teacher_id: teacherId,
				teacher_name: actorName,
				due_date: postType === "homework" ? postDueDate : void 0,
				max_points: postType === "homework" ? Number(postMaxPoints) || 20 : void 0,
				description: postDescription.trim(),
				attachment_name: postAttachmentName.trim() || `${postTitle.replace(/\s+/g, "_")}.pdf`,
				attachment_size: postAttachmentSize || "1.8 MB",
				attachment_data: postAttachmentData || void 0,
				attachment_type: "application/pdf",
				academic_year: systemInfo.academic_year || "2025-2026",
				term: dbStore.getCurrentTerm()
			}).material_id;
			showToast(`Posted new ${postType.replace("_", " ")} "${postTitle}" for ${targetClassName}.`);
		}
		const classesToAttach = postExtraClassIds.length > 0 ? postExtraClassIds : [postClassId];
		if (savedId && (postType === "book" || postType === "syllabus" || classesToAttach.length > 1 || classesToAttach.includes("all"))) dbStore.attachResourceToClasses({
			resource_id: savedId,
			source_kind: "learning_material",
			title: postTitle.trim(),
			subject: postSubject,
			resource_type: postType,
			classIds: classesToAttach,
			attached_by: actorName
		});
		setShowPostModal(false);
	};
	const handleDeleteMaterial = (materialId, title) => {
		dbStore.deleteLearningMaterial(materialId);
		showToast(`Material "${title}" removed.`);
	};
	const handleOpenReview = (mat) => {
		setReviewMaterial(mat);
		setSelectedSubmissionToGrade(null);
	};
	const handleSelectSubmissionToGrade = (sub) => {
		setSelectedSubmissionToGrade(sub);
		setScoreInput(sub.score !== void 0 ? String(sub.score) : "");
		setGradeInput(sub.grade || "A");
		setFeedbackInput(sub.teacher_feedback || "");
	};
	const handleSaveGrade = (e) => {
		e.preventDefault();
		if (!selectedSubmissionToGrade) return;
		const numScore = parseFloat(scoreInput) || 0;
		dbStore.gradeHomeworkSubmission(selectedSubmissionToGrade.submission_id, gradeInput, numScore, feedbackInput.trim());
		showToast(`Graded submission for ${selectedSubmissionToGrade.student_name}: ${numScore} pts (${gradeInput}).`);
		setSelectedSubmissionToGrade(null);
	};
	const handleOpenStudentSubmit = (mat) => {
		setSubmittingMaterial(mat);
		const existing = submissions.find((s) => s.material_id === mat.material_id && s.student_id === currentStudent?.student_id);
		if (existing) {
			setStudentTextAnswer(existing.submission_text || "");
			setStudentFileName(existing.attachment_name || "");
			setStudentFileSize(existing.attachment_size || "");
			setStudentFileData(existing.attachment_data || "");
		} else {
			setStudentTextAnswer("");
			setStudentFileName("");
			setStudentFileSize("");
			setStudentFileData("");
		}
		setShowSubmitModal(true);
	};
	const handleSaveStudentSubmission = (e) => {
		e.preventDefault();
		if (!submittingMaterial || !currentStudent) return;
		if (!studentTextAnswer.trim() && !studentFileName) {
			showToast("Please provide written answers or attach a document before turning in.");
			return;
		}
		dbStore.submitHomework({
			material_id: submittingMaterial.material_id,
			student_id: currentStudent.student_id,
			student_name: `${currentStudent.first_name} ${currentStudent.last_name}`,
			admission_no: currentStudent.admission_no,
			submission_text: studentTextAnswer.trim(),
			attachment_name: studentFileName || void 0,
			attachment_size: studentFileSize || void 0,
			attachment_data: studentFileData || void 0,
			status: "submitted"
		});
		showToast(`Homework assignment "${submittingMaterial.title}" turned in successfully!`);
		setShowSubmitModal(false);
	};
	const allowedTeacherClassIds = (0, import_react.useMemo)(() => new Set(classes.map((c) => Number(c.class_id))), [classes]);
	const filteredMaterials = (0, import_react.useMemo)(() => {
		const classAttachments = dbStore.getGradeResourceAttachments({ sourceKind: "learning_material" });
		return materials.filter((m) => {
			const attachedClassIds = classAttachments.filter((a) => a.resource_id === m.material_id).map((a) => a.class_id);
			if (effectiveRole === "teacher" && teacherProfile) {
				const matchesAllowedPrimary = m.class_id ? allowedTeacherClassIds.has(Number(m.class_id)) : false;
				const matchesAllowedAttached = attachedClassIds.some((cid) => cid !== "all" && allowedTeacherClassIds.has(Number(cid)));
				const isOwnAuthor = m.teacher_id === teacherProfile.teacher_id && allowedTeacherClassIds.size > 0;
				if (!matchesAllowedPrimary && !matchesAllowedAttached && !isOwnAuthor) return false;
			}
			if (effectiveRole === "student" && currentStudent) {
				const matchesPrimary = !m.class_id || !currentStudent.class_id || m.class_id === currentStudent.class_id;
				const matchesAttached = attachedClassIds.includes("all") || currentStudent.class_id !== null && attachedClassIds.includes(currentStudent.class_id);
				if (!matchesPrimary && !matchesAttached) return false;
			}
			if (selectedTermFilter !== "all") {
				const matTerm = m.term || dbStore.getCurrentTerm();
				if (dbStore.normalizeTermKey(matTerm) !== dbStore.normalizeTermKey(selectedTermFilter)) return false;
			}
			if (typeFilter !== "all" && m.type !== typeFilter) return false;
			if (selectedClassId !== "all") {
				const matchesPrimary = m.class_id === selectedClassId;
				const matchesAttached = attachedClassIds.includes("all") || attachedClassIds.includes(selectedClassId);
				if (!matchesPrimary && !matchesAttached) return false;
			}
			if (selectedSubject !== "all") {
				if (m.subject.toUpperCase() !== selectedSubject.toUpperCase()) return false;
			}
			if (searchQuery.trim()) {
				const q = searchQuery.toLowerCase();
				const matchesTitle = m.title.toLowerCase().includes(q);
				const matchesDesc = m.description.toLowerCase().includes(q);
				const matchesSubj = m.subject.toLowerCase().includes(q);
				const matchesTeacher = m.teacher_name.toLowerCase().includes(q);
				if (!matchesTitle && !matchesDesc && !matchesSubj && !matchesTeacher) return false;
			}
			if (effectiveRole === "student" && currentStudent && statusFilter !== "all") {
				const sub = submissions.find((s) => s.material_id === m.material_id && s.student_id === currentStudent.student_id);
				if (statusFilter === "pending" && (sub || m.type !== "homework")) return false;
				if (statusFilter === "submitted" && (!sub || sub.status !== "submitted")) return false;
				if (statusFilter === "graded" && (!sub || sub.status !== "graded")) return false;
			}
			return true;
		});
	}, [
		materials,
		typeFilter,
		selectedClassId,
		selectedSubject,
		selectedTermFilter,
		searchQuery,
		statusFilter,
		effectiveRole,
		teacherProfile,
		allowedTeacherClassIds,
		currentStudent,
		submissions
	]);
	const totalHomework = materials.filter((m) => m.type === "homework").length;
	const totalNotes = materials.filter((m) => m.type === "notes").length;
	const totalDocs = materials.filter((m) => m.type === "document" || m.type === "past_paper").length;
	const totalBooks = materials.filter((m) => m.type === "book").length;
	const totalSyllabi = materials.filter((m) => m.type === "syllabus").length;
	const studentPendingCount = (0, import_react.useMemo)(() => {
		if (!currentStudent) return 0;
		return materials.filter((m) => m.type === "homework" && m.class_id === currentStudent.class_id && !submissions.some((s) => s.material_id === m.material_id && s.student_id === currentStudent.student_id)).length;
	}, [
		materials,
		currentStudent,
		submissions
	]);
	const studentGradedCount = (0, import_react.useMemo)(() => {
		if (!currentStudent) return 0;
		return submissions.filter((s) => s.student_id === currentStudent.student_id && s.status === "graded").length;
	}, [submissions, currentStudent]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			toastMessage && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "fixed top-20 right-6 z-50 p-4 bg-slate-900 text-white text-xs font-medium rounded-xl shadow-xl flex items-center gap-3 border border-slate-700 animate-in fade-in slide-in-from-top-2 duration-200",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4 text-emerald-400 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: toastMessage })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-white rounded-xl border border-slate-200 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex items-center gap-2",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-lg font-bold text-slate-900",
						children: effectiveRole === "teacher" ? "Teacher Study Center: Homework, Notes & PDF Documents" : effectiveRole === "student" ? "My Homework, Revision Notes & Past Papers" : "Curriculum Homework & Study Documents"
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-slate-500 mt-0.5",
					children: effectiveRole === "teacher" ? "Post homework assignments, lecture handouts, and official PDF documents for enrolled cohorts and grade learner submissions." : effectiveRole === "student" ? `Access curriculum study notes, past examination papers, and turn in homework assignments for ${currentStudent?.class_name || "enrolled cohort"}.` : "Supervise curriculum material distribution across classes and subjects."
				})] }), (effectiveRole === "teacher" || effectiveRole === "admin") && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-2 shrink-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setSyllabusTestTarget({ material: null }),
						className: "flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-bold text-slate-950 bg-amber-400 hover:bg-amber-300 rounded-lg shadow-2xs transition-colors cursor-pointer shrink-0",
						title: "Upload any syllabus document or select an uploaded syllabus to generate a CBT test",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Upload Syllabus & Create Test" })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: handleOpenCreateModal,
						className: "flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg shadow-2xs transition-colors cursor-pointer shrink-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Post Homework or Notes" })]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-2 sm:grid-cols-4 gap-4",
				children: effectiveRole === "student" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-4 bg-white rounded-xl border border-slate-200",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs text-slate-500 block uppercase font-medium",
								children: "Pending Homework"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-2xl font-black text-rose-700 mt-1 font-mono",
								children: studentPendingCount
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[11px] text-slate-400",
								children: "Due for submission"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-4 bg-white rounded-xl border border-slate-200",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs text-slate-500 block uppercase font-medium",
								children: "Graded Tasks"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-2xl font-black text-emerald-700 mt-1 font-mono",
								children: studentGradedCount
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[11px] text-slate-400",
								children: "Reviewed with scores"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-4 bg-white rounded-xl border border-slate-200",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs text-slate-500 block uppercase font-medium",
								children: "Study Notes"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-2xl font-black text-slate-900 mt-1 font-mono",
								children: totalNotes
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[11px] text-slate-400",
								children: "PDF revisions available"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-4 bg-white rounded-xl border border-slate-200",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs text-slate-500 block uppercase font-medium",
								children: "Past Papers & Guides"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-2xl font-black text-indigo-700 mt-1 font-mono",
								children: totalDocs
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[11px] text-slate-400",
								children: "Specimens & handouts"
							})
						]
					})
				] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-4 bg-white rounded-xl border border-slate-200",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs text-slate-500 block uppercase font-medium",
								children: "Total Resources"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-2xl font-black text-slate-900 mt-1 font-mono",
								children: materials.length
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[11px] text-slate-400",
								children: "Active learning items"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-4 bg-white rounded-xl border border-slate-200",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs text-slate-500 block uppercase font-medium",
								children: "Homework Tasks"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-2xl font-black text-indigo-700 mt-1 font-mono",
								children: totalHomework
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[11px] text-slate-400",
								children: "Assignments with deadlines"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-4 bg-white rounded-xl border border-slate-200",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs text-slate-500 block uppercase font-medium",
								children: "Notes & Guides"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-2xl font-black text-slate-900 mt-1 font-mono",
								children: totalNotes + totalDocs
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[11px] text-slate-400",
								children: "Lecture notes & specimens"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-4 bg-white rounded-xl border border-slate-200",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs text-slate-500 block uppercase font-medium",
								children: "Student Submissions"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-2xl font-black text-emerald-700 mt-1 font-mono",
								children: submissions.length
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[11px] text-slate-400",
								children: "Submissions received"
							})
						]
					})
				] })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-white rounded-xl border border-slate-200 p-4 space-y-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: () => setTypeFilter("all"),
								className: `px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${typeFilter === "all" ? "bg-white text-slate-900 shadow-2xs" : "text-slate-600 hover:text-slate-900"}`,
								children: [
									"All Types (",
									materials.length,
									")"
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: () => setTypeFilter("homework"),
								className: `px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${typeFilter === "homework" ? "bg-white text-indigo-900 shadow-2xs" : "text-slate-600 hover:text-slate-900"}`,
								children: [
									"Homework (",
									totalHomework,
									")"
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: () => setTypeFilter("notes"),
								className: `px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${typeFilter === "notes" ? "bg-white text-slate-900 shadow-2xs" : "text-slate-600 hover:text-slate-900"}`,
								children: [
									"Revision Notes (",
									totalNotes,
									")"
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => setTypeFilter("document"),
								className: `px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${typeFilter === "document" ? "bg-white text-slate-900 shadow-2xs" : "text-slate-600 hover:text-slate-900"}`,
								children: "Handouts"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => setTypeFilter("past_paper"),
								className: `px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${typeFilter === "past_paper" ? "bg-white text-slate-900 shadow-2xs" : "text-slate-600 hover:text-slate-900"}`,
								children: "Past Papers"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: () => setTypeFilter("book"),
								className: `px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${typeFilter === "book" ? "bg-white text-emerald-900 shadow-2xs" : "text-slate-600 hover:text-slate-900"}`,
								children: [
									"Books (",
									totalBooks,
									")"
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: () => setTypeFilter("syllabus"),
								className: `px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${typeFilter === "syllabus" ? "bg-white text-emerald-900 shadow-2xs" : "text-slate-600 hover:text-slate-900"}`,
								children: [
									"CDC Syllabi (",
									totalSyllabi,
									")"
								]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative w-full sm:w-auto sm:min-w-[220px]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							placeholder: "Search topic, subject or instructor...",
							value: searchQuery,
							onChange: (e) => setSearchQuery(e.target.value),
							className: "w-full pl-8 pr-3 py-1.5 text-xs border border-slate-300 rounded-lg text-slate-800 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500"
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-3 pt-2 border-t border-slate-100 text-xs",
					children: [
						effectiveRole !== "student" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "text-slate-600 font-medium",
								children: "Class / Grade:"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								value: selectedClassId,
								onChange: (e) => setSelectedClassId(e.target.value === "all" ? "all" : Number(e.target.value)),
								className: "px-2.5 py-1 text-xs border border-slate-300 rounded-lg text-slate-800 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "all",
									children: "All Cohorts"
								}), classes.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
									value: c.class_id,
									children: [
										c.class_name,
										" · ",
										c.section
									]
								}, c.class_id))]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "text-slate-600 font-medium",
								children: "Subject:"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								value: selectedSubject,
								onChange: (e) => setSelectedSubject(e.target.value),
								className: "px-2.5 py-1 text-xs border border-slate-300 rounded-lg text-slate-800 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "all",
									children: "All Subjects"
								}), subjects.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: s.name,
									children: s.name
								}, s.id))]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "text-slate-600 font-medium",
								children: "Term:"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								value: selectedTermFilter,
								onChange: (e) => setSelectedTermFilter(e.target.value),
								className: "px-2.5 py-1 text-xs border border-slate-300 rounded-lg text-slate-800 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "all",
									children: "All Terms (History)"
								}), dbStore.getAvailableTerms().map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
									value: t,
									children: [t, dbStore.isTermActive(t) ? " (Active)" : " (Previous)"]
								}, t))]
							})]
						}),
						effectiveRole === "student" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "text-slate-600 font-medium",
								children: "Task Status:"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								value: statusFilter,
								onChange: (e) => setStatusFilter(e.target.value),
								className: "px-2.5 py-1 text-xs border border-slate-300 rounded-lg text-slate-800 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "all",
										children: "All Statuses"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "pending",
										children: "Pending Submission"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "submitted",
										children: "Turned In (Pending Review)"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "graded",
										children: "Graded with Feedback"
									})
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-slate-400 text-[11px] ml-auto",
							children: [
								"Showing ",
								filteredMaterials.length,
								" resources"
							]
						})
					]
				})]
			}),
			filteredMaterials.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-white rounded-xl border border-slate-200 p-12 text-center max-w-lg mx-auto",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "w-12 h-12 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center mx-auto mb-3",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "w-6 h-6" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "text-base font-bold text-slate-900",
						children: "No Learning Materials Found"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-slate-500 mt-1.5 leading-relaxed",
						children: "There are currently no homework tasks, revision notes, or PDF documents matching your selected filters."
					}),
					(effectiveRole === "teacher" || effectiveRole === "admin") && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: handleOpenCreateModal,
						className: "mt-4 inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg cursor-pointer",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Post New Learning Material" })]
					})
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-1 md:grid-cols-2 gap-4",
				children: filteredMaterials.map((mat) => {
					const isHomework = mat.type === "homework";
					const studentSub = currentStudent ? submissions.find((s) => s.material_id === mat.material_id && s.student_id === currentStudent.student_id) : void 0;
					const matSubmissions = submissions.filter((s) => s.material_id === mat.material_id);
					const pendingGradingCount = matSubmissions.filter((s) => s.status === "submitted").length;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-white rounded-xl border border-slate-200 p-5 flex flex-col justify-between space-y-4 hover:border-slate-300 transition-colors",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-bold text-indigo-700 uppercase tracking-wide",
											children: mat.subject
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											"aria-hidden": "true",
											children: "·"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-medium text-slate-700",
											children: mat.class_name || "All Cohorts"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											"aria-hidden": "true",
											children: "·"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "capitalize",
											children: mat.type.replace("_", " ")
										}),
										isHomework && mat.due_date && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											"aria-hidden": "true",
											children: "·"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-rose-700 font-semibold",
											children: ["Due: ", mat.due_date]
										})] }),
										isHomework && mat.max_points && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											"aria-hidden": "true",
											children: "·"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-mono text-slate-700",
											children: [mat.max_points, " pts"]
										})] })
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-bold text-slate-900 text-sm leading-snug",
									children: mat.title
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-slate-600 line-clamp-3 leading-relaxed",
									children: mat.description
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-3 bg-slate-50 rounded-lg border border-slate-200 flex items-center justify-between gap-3 text-xs",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2.5 min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "w-8 h-8 rounded-lg bg-rose-50 border border-rose-200 text-rose-600 flex items-center justify-center shrink-0",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "w-4 h-4" })
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "font-semibold text-slate-900 truncate",
												children: mat.attachment_name || `${mat.title}.pdf`
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "text-[11px] text-slate-400",
												children: ["PDF Document · ", mat.attachment_size || "1.8 MB"]
											})]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex items-center gap-1.5 shrink-0",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											onClick: () => setPreviewMaterial(mat),
											className: "px-2.5 py-1 text-xs font-semibold text-slate-700 hover:text-indigo-600 hover:bg-slate-100 rounded border border-slate-300 transition-colors cursor-pointer flex items-center gap-1",
											title: "Preview PDF Document in browser",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Preview" })]
										})
									})]
								}),
								effectiveRole === "student" && isHomework && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-xs pt-1",
									children: studentSub ? studentSub.status === "graded" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-3 bg-emerald-50 border border-emerald-200 rounded-lg text-emerald-950 space-y-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between font-bold text-emerald-800",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "flex items-center gap-1.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4 text-emerald-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Graded by Instructor" })]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "font-mono text-sm",
												children: [
													studentSub.score,
													" / ",
													mat.max_points || 20,
													" pts (",
													studentSub.grade,
													")"
												]
											})]
										}), studentSub.teacher_feedback && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-[11px] text-emerald-800 pt-1 border-t border-emerald-200/60 leading-relaxed",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Feedback:" }),
												" ",
												studentSub.teacher_feedback
											]
										})]
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-2.5 bg-blue-50 border border-blue-200 rounded-lg text-blue-900 flex items-center justify-between",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "flex items-center gap-1.5 text-[11px] font-medium",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-3.5 h-3.5 text-blue-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
												"Turned in on ",
												studentSub.submitted_at.split(" ")[0],
												" · Awaiting grading"
											] })]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											onClick: () => handleOpenStudentSubmit(mat),
											className: "text-[11px] font-bold text-blue-700 hover:underline cursor-pointer",
											children: "Edit / Resubmit"
										})]
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "p-2.5 bg-amber-50 border border-amber-200 rounded-lg text-amber-900 flex items-center justify-between",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "flex items-center gap-1.5 text-[11px] font-medium",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-3.5 h-3.5 text-amber-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Pending submission · Due ", mat.due_date || "soon"] })]
										})
									})
								}),
								(effectiveRole === "teacher" || effectiveRole === "admin") && isHomework && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between text-xs text-slate-500 pt-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
										"Submissions: ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
											className: "text-slate-900",
											children: matSubmissions.length
										}),
										" enrolled pupils"
									] }), pendingGradingCount > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-amber-700 font-semibold flex items-center gap-1",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "w-2 h-2 rounded-full bg-amber-500 animate-pulse" }),
											pendingGradingCount,
											" awaiting grading"
										]
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-emerald-700 font-medium",
										children: "All reviewed"
									})]
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "pt-3 border-t border-slate-100 flex items-center justify-between gap-2 text-xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-[11px] text-slate-400",
								children: [
									"By ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: mat.teacher_name }),
									" · ",
									mat.created_at.split(" ")[0]
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [
									effectiveRole === "student" && isHomework && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										onClick: () => handleOpenStudentSubmit(mat),
										className: `px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer flex items-center gap-1.5 ${studentSub ? "bg-slate-100 text-slate-700 hover:bg-slate-200" : "bg-indigo-600 hover:bg-indigo-700 text-white shadow-2xs"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: studentSub ? "Update Submission" : "Submit Homework" })]
									}),
									(effectiveRole === "teacher" || effectiveRole === "admin") && isHomework && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										onClick: () => handleOpenReview(mat),
										className: "px-3 py-1.5 text-xs font-semibold bg-indigo-50 hover:bg-indigo-100 text-indigo-900 border border-indigo-200 rounded-lg transition-colors cursor-pointer flex items-center gap-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileCheck, { className: "w-3.5 h-3.5 text-indigo-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
											"Review Submissions (",
											matSubmissions.length,
											")"
										] })]
									}),
									(effectiveRole === "teacher" || effectiveRole === "admin") && !isHomework && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => setSyllabusTestTarget({ material: mat }),
										className: "px-2.5 py-1.5 text-xs font-bold bg-amber-100 hover:bg-amber-200 text-amber-950 border border-amber-300 rounded-lg transition-colors cursor-pointer flex items-center gap-1",
										title: "Generate an Online CBT Test from this syllabus or study resource",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-3.5 h-3.5 text-amber-700" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Create Test" })]
									}),
									(effectiveRole === "teacher" || effectiveRole === "admin") && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										onClick: () => handleOpenEditModal(mat),
										className: "p-1.5 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer",
										title: "Edit Resource",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pen, { className: "w-3.5 h-3.5" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										onClick: () => handleDeleteMaterial(mat.material_id, mat.title),
										className: "p-1.5 text-rose-500 hover:text-rose-700 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer",
										title: "Delete Resource",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "w-3.5 h-3.5" })
									})] })
								]
							})]
						})]
					}, mat.material_id);
				})
			}),
			previewMaterial && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PdfDocumentPreviewModal, {
				material: previewMaterial,
				onClose: () => setPreviewMaterial(null),
				schoolName: systemInfo.school_name
			}),
			showPostModal && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 overflow-y-auto",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-white rounded-xl border border-slate-200 shadow-2xl max-w-2xl w-full max-h-[92vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-150",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between px-6 py-4 border-b border-slate-200 bg-slate-50/80 shrink-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "w-8 h-8 rounded-lg bg-indigo-50 border border-indigo-200 text-indigo-700 flex items-center justify-center",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "w-4 h-4" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-bold text-slate-900 text-sm sm:text-base",
									children: editingMaterial ? "Edit Learning Resource" : "Post Homework, Notes or PDF Document"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-slate-500",
									children: "Publish academic content directly to learners' dashboards"
								})] })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => setShowPostModal(false),
								className: "text-slate-400 hover:text-slate-700 p-1 rounded-lg",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-5 h-5" })
							})]
						}),
						!editingMaterial && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "px-6 py-2.5 bg-indigo-50/60 border-b border-indigo-100 flex flex-wrap items-center gap-2 text-xs",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "font-semibold text-indigo-900 text-[11px] uppercase tracking-wide flex items-center gap-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-3.5 h-3.5 text-indigo-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Curriculum Quick Starters:" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => applyTemplate("math"),
									className: "px-2 py-1 bg-white hover:bg-indigo-100 text-indigo-900 rounded border border-indigo-200 text-[11px] font-medium transition-colors cursor-pointer",
									children: "Math Quadratic Homework"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => applyTemplate("bio"),
									className: "px-2 py-1 bg-white hover:bg-indigo-100 text-indigo-900 rounded border border-indigo-200 text-[11px] font-medium transition-colors cursor-pointer",
									children: "Biology Cell Revision Notes"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => applyTemplate("physics"),
									className: "px-2 py-1 bg-white hover:bg-indigo-100 text-indigo-900 rounded border border-indigo-200 text-[11px] font-medium transition-colors cursor-pointer",
									children: "Physics 2025 Specimen Paper"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => applyTemplate("english"),
									className: "px-2 py-1 bg-white hover:bg-indigo-100 text-indigo-900 rounded border border-indigo-200 text-[11px] font-medium transition-colors cursor-pointer",
									children: "English Essay Guide"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							onSubmit: handleSaveMaterial,
							className: "p-6 overflow-y-auto space-y-4 text-xs",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block font-semibold text-slate-800 mb-1.5",
									children: "Resource Classification:"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid grid-cols-2 sm:grid-cols-3 gap-2",
									children: [
										{
											id: "homework",
											label: "Homework Task"
										},
										{
											id: "notes",
											label: "Study / Lecture Notes"
										},
										{
											id: "document",
											label: "Syllabus Handout"
										},
										{
											id: "past_paper",
											label: "Past Exam Paper"
										},
										{
											id: "book",
											label: "Book / Textbook"
										},
										{
											id: "syllabus",
											label: "CDC Syllabus"
										}
									].map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setPostType(t.id),
										className: `p-2.5 rounded-lg border text-center transition-colors cursor-pointer font-medium ${postType === t.id ? "bg-indigo-600 text-white border-indigo-600 font-bold" : "bg-white hover:bg-slate-50 text-slate-700 border-slate-300"}`,
										children: t.label
									}, t.id))
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "block font-semibold text-slate-800 mb-1",
									children: [
										"Resource Title & Topic Name ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-rose-500",
											children: "*"
										}),
										":"
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									required: true,
									placeholder: "e.g. Quadratic Equations & Factoring Problem Set or CDC Biology Syllabus",
									value: postTitle,
									onChange: (e) => setPostTitle(e.target.value),
									className: "w-full px-3 py-2 border border-slate-300 rounded-lg text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 text-xs"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "block font-semibold text-slate-800 mb-1",
										children: "Subject:"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
										value: postSubject,
										onChange: (e) => setPostSubject(e.target.value),
										className: "w-full px-3 py-2 border border-slate-300 rounded-lg text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 text-xs",
										children: subjects.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: s.name,
											children: s.name
										}, s.id))
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "block font-semibold text-slate-800 mb-1",
										children: "Primary Target Class:"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
										value: postClassId,
										onChange: (e) => {
											const nextCid = Number(e.target.value);
											setPostClassId(nextCid);
											setPostExtraClassIds((prev) => prev.includes("all") || prev.includes(nextCid) ? prev : [...prev, nextCid]);
										},
										className: "w-full px-3 py-2 border border-slate-300 rounded-lg text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 text-xs",
										children: classes.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
											value: c.class_id,
											children: [
												c.class_name,
												" · ",
												c.section
											]
										}, c.class_id))
									})] })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-3 bg-emerald-50/60 border border-emerald-200 rounded-lg space-y-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between flex-wrap gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "font-semibold text-emerald-950",
											children: [
												"Attach to Additional Grades / Classes (",
												postExtraClassIds.length,
												" selected):"
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setPostExtraClassIds((prev) => prev.includes("all") ? [postClassId] : ["all"]),
											className: "text-[11px] font-bold text-emerald-700 hover:underline cursor-pointer",
											children: postExtraClassIds.includes("all") ? "Limit to Selected Grades" : "Assign to All Grades"
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex flex-wrap gap-1.5 max-h-24 overflow-y-auto",
										children: classes.map((c) => {
											const checked = postExtraClassIds.includes("all") || postExtraClassIds.includes(c.class_id);
											return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
												className: `inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-[11px] cursor-pointer ${checked ? "bg-emerald-600 text-white border-emerald-600 font-semibold" : "bg-white text-slate-700 border-slate-300"}`,
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "checkbox",
													checked,
													onChange: () => setPostExtraClassIds((prev) => {
														const withoutAll = prev.filter((x) => x !== "all");
														return withoutAll.includes(c.class_id) ? withoutAll.filter((x) => x !== c.class_id) : [...withoutAll, c.class_id];
													}),
													className: "sr-only"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: c.class_name })]
											}, c.class_id);
										})
									})]
								}),
								postType === "homework" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-1 sm:grid-cols-2 gap-3 p-3 bg-amber-50/60 border border-amber-200 rounded-lg",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "block font-semibold text-amber-900 mb-1",
										children: "Submission Deadline (Due Date):"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "date",
										required: true,
										value: postDueDate,
										onChange: (e) => setPostDueDate(e.target.value),
										className: "w-full px-3 py-1.5 border border-amber-300 rounded-lg text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-amber-500 text-xs"
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "block font-semibold text-amber-900 mb-1",
										children: "Maximum Assessment Points:"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "number",
										min: "1",
										max: "1000",
										value: postMaxPoints,
										onChange: (e) => setPostMaxPoints(e.target.value),
										className: "w-full px-3 py-1.5 border border-amber-300 rounded-lg text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-amber-500 text-xs"
									})] })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "block font-semibold text-slate-800 mb-1",
									children: "Detailed Learning Instructions / Assignment Questions:"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
									rows: 4,
									required: true,
									placeholder: "Describe the learning objectives, specific textbook questions, required working steps, and criteria...",
									value: postDescription,
									onChange: (e) => setPostDescription(e.target.value),
									className: "w-full px-3 py-2 border border-slate-300 rounded-lg text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 text-xs leading-relaxed"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-4 bg-slate-50 border border-slate-200 rounded-lg space-y-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-semibold text-slate-900 flex items-center gap-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Paperclip, { className: "w-4 h-4 text-indigo-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "PDF Document / File Attachment" })]
										}), postAttachmentName && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-[11px] text-slate-500 font-mono",
											children: [
												postAttachmentName,
												" (",
												postAttachmentSize || "1.8 MB",
												")"
											]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-col sm:flex-row items-center gap-2",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "file",
												ref: fileInputRef,
												accept: ".pdf,.doc,.docx,.txt",
												onChange: handleFileUpload,
												className: "hidden"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => fileInputRef.current?.click(),
												className: "w-full sm:w-auto flex items-center justify-center gap-2 px-3 py-2 bg-white hover:bg-slate-100 border border-slate-300 rounded-lg text-slate-700 font-medium cursor-pointer transition-colors",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "w-3.5 h-3.5 text-slate-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: postAttachmentName ? "Replace Attached PDF" : "Upload Local PDF File" })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => {
													const cleanTitle = postTitle.trim() || "Curriculum_Material";
													setPostAttachmentName(`${cleanTitle.replace(/\s+/g, "_")}.pdf`);
													setPostAttachmentSize("2.1 MB");
													showToast("Generated school assessment PDF attachment.");
												},
												className: "w-full sm:w-auto flex items-center justify-center gap-2 px-3 py-2 bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 rounded-lg text-indigo-900 font-medium cursor-pointer transition-colors",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "w-3.5 h-3.5 text-indigo-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Auto-Attach School PDF" })]
											}),
											postAttachmentName && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => {
													setPostAttachmentName("");
													setPostAttachmentSize("");
													setPostAttachmentData("");
												},
												className: "text-xs text-rose-600 hover:text-rose-800 hover:underline p-1 cursor-pointer",
												children: "Remove"
											})
										]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "pt-3 border-t border-slate-200 flex items-center justify-end gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setShowPostModal(false),
										className: "px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 border border-slate-300 rounded-lg transition-colors cursor-pointer",
										children: "Cancel"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "submit",
										className: "px-5 py-2 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg transition-colors shadow-2xs cursor-pointer",
										children: editingMaterial ? "Save Changes" : "Publish to Learners"
									})]
								})
							]
						})
					]
				})
			}),
			reviewMaterial && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 overflow-y-auto",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-white rounded-xl border border-slate-200 shadow-2xl max-w-4xl w-full max-h-[92vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-150",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between px-6 py-4 border-b border-slate-200 bg-slate-50/80 shrink-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-bold text-slate-900 text-sm sm:text-base",
									children: "Learner Submissions & Grading Review"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "px-2 py-0.5 bg-indigo-100 text-indigo-800 font-mono text-[11px] rounded font-bold",
									children: reviewMaterial.subject
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-slate-500",
								children: [
									reviewMaterial.title,
									" · ",
									reviewMaterial.class_name,
									" (Max: ",
									reviewMaterial.max_points || 20,
									" pts)"
								]
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => {
									setReviewMaterial(null);
									setSelectedSubmissionToGrade(null);
								},
								className: "text-slate-400 hover:text-slate-700 p-1 rounded-lg",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-5 h-5" })
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-6 overflow-y-auto flex-1 space-y-6 text-xs",
							children: [selectedSubmissionToGrade ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-5 bg-indigo-50/80 border border-indigo-200 rounded-xl space-y-4 animate-in fade-in duration-150",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between pb-3 border-b border-indigo-200",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", {
											className: "font-bold text-indigo-950 text-sm",
											children: [
												"Grade Learner: ",
												selectedSubmissionToGrade.student_name,
												" (",
												selectedSubmissionToGrade.admission_no,
												")"
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-[11px] text-indigo-700",
											children: ["Submitted: ", selectedSubmissionToGrade.submitted_at]
										})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setSelectedSubmissionToGrade(null),
											className: "text-indigo-600 hover:text-indigo-900 text-xs font-semibold cursor-pointer",
											children: "← Back to List"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-2",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[11px] font-bold text-slate-500 uppercase tracking-wide",
												children: "Learner Submitted Answer:"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "p-3 bg-white border border-indigo-200 rounded-lg text-xs leading-relaxed text-slate-800 whitespace-pre-wrap max-h-40 overflow-y-auto",
												children: selectedSubmissionToGrade.submission_text || "No text answers entered."
											}),
											selectedSubmissionToGrade.attachment_name && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "p-2.5 bg-white border border-indigo-200 rounded-lg flex items-center justify-between",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-2",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "w-4 h-4 text-rose-600" }),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "font-medium text-slate-900",
															children: selectedSubmissionToGrade.attachment_name
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "text-[11px] text-slate-400",
															children: [
																"(",
																selectedSubmissionToGrade.attachment_size || "1.2 MB",
																")"
															]
														})
													]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-emerald-700 font-semibold text-[11px]",
													children: "Attachment Verified"
												})]
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
										onSubmit: handleSaveGrade,
										className: "space-y-3 pt-2",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
													className: "block font-semibold text-indigo-950 mb-1",
													children: [
														"Score Awarded (out of ",
														reviewMaterial.max_points || 20,
														"):"
													]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "number",
													step: "0.5",
													min: "0",
													max: reviewMaterial.max_points || 100,
													required: true,
													value: scoreInput,
													onChange: (e) => {
														setScoreInput(e.target.value);
														const pct = parseFloat(e.target.value) / (reviewMaterial.max_points || 20) * 100;
														if (pct >= 90) setGradeInput("A+");
														else if (pct >= 80) setGradeInput("A");
														else if (pct >= 70) setGradeInput("B");
														else if (pct >= 60) setGradeInput("C");
														else if (pct >= 50) setGradeInput("D");
														else setGradeInput("F");
													},
													className: "w-full px-3 py-2 bg-white border border-indigo-300 rounded-lg font-mono text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
												})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
													className: "block font-semibold text-indigo-950 mb-1",
													children: "Letter Grade:"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
													value: gradeInput,
													onChange: (e) => setGradeInput(e.target.value),
													className: "w-full px-3 py-2 bg-white border border-indigo-300 rounded-lg font-bold text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
															value: "A+",
															children: "A+ (Distinction 1)"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
															value: "A",
															children: "A (Distinction 2)"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
															value: "B",
															children: "B (Merit)"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
															value: "C",
															children: "C (Credit)"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
															value: "D",
															children: "D (Satisfactory)"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
															value: "F",
															children: "F (Unsatisfactory)"
														})
													]
												})] })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												className: "block font-semibold text-indigo-950 mb-1",
												children: "Constructive Teacher Feedback & Correction Comments:"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "text",
												placeholder: "e.g. Excellent quadratic factoring! Remember to include units on the graph.",
												value: feedbackInput,
												onChange: (e) => setFeedbackInput(e.target.value),
												className: "w-full px-3 py-2 bg-white border border-indigo-300 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500"
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-end gap-2 pt-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => setSelectedSubmissionToGrade(null),
													className: "px-3 py-1.5 bg-white border border-slate-300 rounded-lg text-slate-700 font-semibold cursor-pointer",
													children: "Cancel"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "submit",
													className: "px-4 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-semibold cursor-pointer shadow-xs",
													children: "Commit Grade & Feedback"
												})]
											})
										]
									})
								]
							}) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", {
										className: "font-bold text-slate-900 text-xs uppercase tracking-wide",
										children: [
											"Enrolled Class Roster (",
											classes.find((c) => c.class_id === reviewMaterial.class_id)?.class_name || "Class",
											")"
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-[11px] text-slate-500",
										children: [submissions.filter((s) => s.material_id === reviewMaterial.material_id).length, " turned in"]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "border border-slate-200 rounded-lg overflow-hidden",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
										className: "w-full text-left text-xs",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
											className: "bg-slate-50 border-b border-slate-200 text-slate-600 font-semibold",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													className: "py-2.5 px-3",
													children: "Student Name"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													className: "py-2.5 px-3",
													children: "Adm No"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													className: "py-2.5 px-3",
													children: "Turned In"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													className: "py-2.5 px-3",
													children: "Status"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													className: "py-2.5 px-3",
													children: "Score / Grade"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
													className: "py-2.5 px-3 text-right",
													children: "Action"
												})
											] })
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
											className: "divide-y divide-slate-100",
											children: students.filter((s) => s.class_id === reviewMaterial.class_id).map((studentItem) => {
												const sub = submissions.find((s) => s.material_id === reviewMaterial.material_id && s.student_id === studentItem.student_id);
												return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
													className: "hover:bg-slate-50/80 transition-colors",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
															className: "py-2.5 px-3 font-semibold text-slate-900",
															children: [
																studentItem.first_name,
																" ",
																studentItem.last_name
															]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
															className: "py-2.5 px-3 font-mono text-slate-500",
															children: studentItem.admission_no
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
															className: "py-2.5 px-3 text-slate-500",
															children: sub ? sub.submitted_at.split(" ")[0] : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "text-slate-400 italic",
																children: "Not submitted"
															})
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
															className: "py-2.5 px-3",
															children: sub ? sub.status === "graded" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																className: "text-emerald-700 font-semibold flex items-center gap-1",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-3.5 h-3.5 text-emerald-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Graded" })]
															}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																className: "text-amber-700 font-semibold flex items-center gap-1",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "w-3.5 h-3.5 text-amber-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Submitted" })]
															}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "text-slate-400",
																children: "Pending"
															})
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
															className: "py-2.5 px-3 font-mono",
															children: sub && sub.score !== void 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																className: "font-bold text-slate-900",
																children: [
																	sub.score,
																	" pts (",
																	sub.grade,
																	")"
																]
															}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "text-slate-300",
																children: "—"
															})
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
															className: "py-2.5 px-3 text-right",
															children: sub ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																onClick: () => handleSelectSubmissionToGrade(sub),
																className: "px-2.5 py-1 text-xs font-semibold bg-indigo-50 hover:bg-indigo-100 text-indigo-800 rounded border border-indigo-200 transition-colors cursor-pointer",
																children: sub.status === "graded" ? "Re-Grade" : "Grade Submission"
															}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																onClick: () => {
																	dbStore.submitHomework({
																		material_id: reviewMaterial.material_id,
																		student_id: studentItem.student_id,
																		student_name: `${studentItem.first_name} ${studentItem.last_name}`,
																		admission_no: studentItem.admission_no,
																		submission_text: "Turned in physical paper assignment in classroom.",
																		status: "submitted"
																	});
																	showToast(`Recorded physical assignment for ${studentItem.first_name}.`);
																},
																className: "text-xs text-slate-500 hover:text-indigo-600 underline cursor-pointer",
																children: "Record Paper Turn-in"
															})
														})
													]
												}, studentItem.student_id);
											})
										})]
									})
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "px-6 py-3 border-t border-slate-200 bg-slate-50/80 flex items-center justify-end shrink-0",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => setReviewMaterial(null),
								className: "px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-200/70 border border-slate-300 rounded-lg transition-colors cursor-pointer",
								children: "Close Review"
							})
						})
					]
				})
			}),
			showSubmitModal && submittingMaterial && currentStudent && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 overflow-y-auto",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-white rounded-xl border border-slate-200 shadow-2xl max-w-xl w-full max-h-[92vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-150",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between px-6 py-4 border-b border-slate-200 bg-slate-50/80 shrink-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "w-8 h-8 rounded-lg bg-indigo-50 border border-indigo-200 text-indigo-700 flex items-center justify-center",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "w-4 h-4" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-bold text-slate-900 text-sm sm:text-base",
								children: "Turn In Homework Assignment"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-slate-500",
								children: [
									submittingMaterial.title,
									" · Due: ",
									submittingMaterial.due_date || "Ongoing"
								]
							})] })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => setShowSubmitModal(false),
							className: "text-slate-400 hover:text-slate-700 p-1 rounded-lg",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "w-5 h-5" })
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: handleSaveStudentSubmission,
						className: "p-6 overflow-y-auto space-y-4 text-xs",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-3 bg-indigo-50/70 border border-indigo-200 rounded-lg text-indigo-950",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "font-bold text-xs",
									children: "Teacher Instructions:"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs leading-relaxed mt-1 text-indigo-900",
									children: submittingMaterial.description
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block font-semibold text-slate-800 mb-1",
								children: "Your Written Solution / Answer Text:"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
								rows: 5,
								placeholder: "Type your answers, step-by-step working, or explanation here...",
								value: studentTextAnswer,
								onChange: (e) => setStudentTextAnswer(e.target.value),
								className: "w-full px-3 py-2 border border-slate-300 rounded-lg text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 text-xs leading-relaxed"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-4 bg-slate-50 border border-slate-200 rounded-lg space-y-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "block font-semibold text-slate-800",
										children: "Attach Completed PDF / Image Answer Sheet:"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "file",
										ref: studentFileInputRef,
										accept: ".pdf,.png,.jpg,.jpeg,.doc,.docx",
										onChange: handleStudentFileUpload,
										className: "hidden"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => studentFileInputRef.current?.click(),
											className: "flex items-center gap-2 px-3 py-2 bg-white hover:bg-slate-100 border border-slate-300 rounded-lg text-slate-700 font-medium cursor-pointer",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "w-3.5 h-3.5 text-slate-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: studentFileName ? "Replace Attached File" : "Choose File to Attach" })]
										}), studentFileName && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-mono text-[11px] text-slate-600 truncate",
											children: [
												studentFileName,
												" (",
												studentFileSize || "1.1 MB",
												")"
											]
										})]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "pt-3 border-t border-slate-200 flex items-center justify-end gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setShowSubmitModal(false),
									className: "px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 border border-slate-300 rounded-lg cursor-pointer",
									children: "Cancel"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "submit",
									className: "px-5 py-2 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg cursor-pointer shadow-xs",
									children: "Confirm Turn In"
								})]
							})
						]
					})]
				})
			}),
			syllabusTestTarget && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SyllabusToTestModal, {
				onClose: () => setSyllabusTestTarget(null),
				userRole: effectiveRole === "admin" ? "admin" : "teacher",
				currentUserName: teacherProfile ? `${teacherProfile.first_name} ${teacherProfile.last_name}`.trim() : currentUser?.privileges?.full_name || currentUser?.username || "Subject Teacher",
				teacherId: teacherProfile?.teacher_id,
				defaultClassId: syllabusTestTarget.material?.class_id || (selectedClassId !== "all" ? Number(selectedClassId) : classes[0]?.class_id || 1),
				defaultSubject: syllabusTestTarget.material?.subject || (selectedSubject !== "all" ? selectedSubject : teacherProfile?.subject || "MATHEMATICS"),
				initialMaterial: syllabusTestTarget.material,
				onTestPublished: (exam) => {
					setSyllabusTestTarget(null);
					showToast(`Published online test "${exam.title}" (${exam.questions.length} questions, ${exam.total_marks} marks).`);
				}
			})
		]
	});
};
//#endregion
export { LearningMaterialsModule as t };
