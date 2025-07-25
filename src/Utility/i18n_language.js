import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

const resources = {
  en: {
    //Profilebearbeiten
    translation: {
      CREATE_ACCOUNT: "CREATE ACCOUNT",
      FORGET_PASSWORD: "FORGOT PASSWORD",
      ALREADY_ACCOUNT: "DO YOU ALREADY HAVE AN ACCOUNT",
      RECOVER_PASSWORD: "RECOVER PASSWORD",
      PASS_DES: `You can get an email with information to reset the password`,
      SEND_REQUEST: "SEND REQUEST",
      BACK_TO_LOGIN: "BACK TO LOGIN",
      PROFILE_INFO_HEAD: "Application profile data",
      PROFILE_INFO: `The information about your person, your degree and your university entrance qualification form the basic data of your application and will be saved for further applications. The profile data can be deleted on the homepage via the button "Delete profile data"`,
      "DELETE PROFILE": "Delete Profile",
      "EDIT PROFILE": "Edit Profile",
      MASTER_PROGRAM_NAME: "Master's degree program",
      TERM: "Term",
      APPLICATION: "Application",
      STATUS_OF_APPLICATION: "Status of application",
      APPLY: "Apply",
      FINANCE_ACCOUNTING_AND_TAXES: "Finance, accounting and taxes",
      LASTNAME: "Last Name according to Identity card or passport",
      FIRSTNAME: "First Name according to Identity card or passport",
      GENDER: "Gender",
      BIRTHDATE: "Date of birth",
      PLEASE_SELECT: "Please Select",
      BIRTHCOUNTRY: "Country of birth",
      BIRTHPLACE: "Place of birth",
      CITIZENSHIP: "Nationality",
      STREET_AND_HOUSENUMBER: "Street and Number",
      ADDRESS: "Addition to address (c/o, apartment number e.g.)",
      COUNTRY: "Country",
      PINCODE: "Postal Code",
      PLEASE_UPLOAD_MANDATORY_DOCS:
        "Please upload mandatory documents before submitting the application.",
      PLACE: "City",
      PHONE_NUMBER: "Telephon -/ Mobile number",
      MATH_ECO_STAT: "Math_Eco_Stat",
      MASTER_STUDY: "Master's program",
      STATUS: "Status of Application",
      FINAL_GRADE: "Final Grade",
      PERSONAL_DATA: "Personal Data",
      DEGREE_SEC_HEADING: "Degree with which you are applying",
      TYPE_DEGREE: "Type of degree (e.g. bachelor)",
      NAME_DEGREE: "Name of degree program",
      NAME_UNI: "Name of college or university",
      TYPE_UNI: "Type of the college or university",
      PLACE_UNI: "Place of the college or university",
      COUNTRY_UNI: "Country of the college or university",

      GRADE_INSTRUCTION:
        "(In case the study program has not been finished yet, please fill in the interim GPA)",
      GRADING: "Grading System",
      NUMERIC: "Numerical Scale",
      ALPHABRIC: "Alphabetical Scale",
      GERMAN: "German",
      CANCEL: "Cancel",
      ENGLISH: "English",
      GRADE_DESC:
        'Please fill in the following field if the grade was awarded according to the<strong>"german"  grading system </strong> with the grade 1.0 as the best grade and 4.0 as the worst grade for passing:',

      HIGH_SCORE: "Bestmögliche Note",
      LOW_SCORE: "Note, die mind. zum Bestehen notwendig ist",
      GRADE_DESC_NUM:
        "Bitte folgende Felder ausfüllen bei Abschlüssen <strong> mit anderer numerischer (z.B. 0-100) Skala:</strong>",
      GRADE_DESC_ALPHA:
        "Bitte folgende Felder ausfüllen bei Abschlüssen  <strong> mit einer nicht numerischen (z.B. A-Z) Skala: </strong>",
      PROGRESS_STUDY: "Progress of study",
      COURSE_COMPLETION:
        "Have you already completed all the courses required to obtain the degree you are seeking?",
      HOW_MANY_CREDIT:
        "How many ECTS credits have you already earned? (Note: at least 150 credits must already have been achieved)",
      BACHELOR_COMPLETION: "Have you already passed your bachelor thesis?",
      OTHER_QUALIFICATION: "Are there any other academic qualifications?",
      WHICH: "Which?",
      SECONDARY_SCHOOL_CERTIFICATE: "Secondary School Certificate",
      COUNTRY_CERTIFICATE: "In which country did you acquire your certificate?",
      TYPE_CERTIFICATE: "Type of Certificate",
      DATE_OF_AWARD: "Date of Award (Year)",
      SCHOOL_NAME: "Name of the School",
      ACQUISITION_PLACE: "Place of Acquisition",
      EDUCATION_DURATION: "Duration of Education (in years)",
      SAVE: "Save",

      //FinTaxAcc
      FINTAXACC_HEADING:
        "Knowledge for the Master's degree in Finance, Accounting and Taxes",
      FTA_SEC_1:
        "Query about completed modules in mathematics, statistics or econometrics (requirements)",
      FTA_SEC_1_DES:
        'Please indicate whether you have already successfully completed the required achievements according to § 2 of the regulations on entry requirements and admission to the Master\'s degree program <strong>"Finance, Accounting and Taxes"</strong> to the corresponding extent:',

      MODULE_TITEL: "Module titel",
      UNI_NAME: "Name of the University	",
      CREDITS: "Credits",
      ADD_MODULE: "Add Module",
      ADD_STUDY_DEGREE: "Add Study Degree",
      DELETE_STUDY_DEGREE: "Delete Study Degree",
      MODULE_NAME: "Name of the Module",
      NO_OF_CREDITS: "No. of Credits",
      FTA_SEC_2:
        "Query on completed modules in business administration and economics (requirements)",
      FTA_SEC_2_DES:
        'Please indicate whether you have already successfully completed the required achievements according to § 2 of the regulations on entry requirements and admission to the Master\'s degree program "Finance, Accounting and Taxes" to the corresponding extent:',
      FTA_SEC_3:
        "Query on completed modules in unicorn research (requirements)",
      CONTINUE_SAVE: "Save & Continue",
      FIRST_SEC_FTA:
        "In the first section of Mathematics, Statisctics and Economics you have so far entered {{credits}} credits of the minimum required 12 credits.",
      SECOND_SEC_FTA:
        "In the second section of  Mathematics, Statisctics and Economics, you have so far entered {{credits}} credits of the minimum required 60 credits.",
      THIRD_SEC_FTA:
        "In the third section of  Mathematics, Statisctics and Economics, you have so far entered {{credits}} credits of the minimum required 12 credits.",
      //MathEcoStat
      STUDY_ABROAD: "Study Abroads",
      STUDY_ABROAD_DES:
        "Study in a country other than that specified for the degree on the first page:",
      DURATION_IN_MONTHS: "Duration of the study abroad in months",
      FACULTY: "Faculty / Institute",
      CITY: "City",
      OTHER: "Other",

      STUDY_ABROAD_TYPE: "Type of study abroad",
      ADD_STUDY_ABROAD: "Add Study Abroad",
      DELETE_STUDY_ABROAD: "Delete Study Abroad",
      LANGUAGE_KNOWN: "Linguistic proficiency",
      GERMAN_LEVEL: "German (Level / Proof)",
      ENGLISH_LEVEL: "English (Level / Proof)",
      ADDITIONAL_LANG_SKILLS: "Additional language skills",
      LANGUAGE: "Language",
      LANGUAGE_LEVEL: "Language Level",
      PROOF_CERTIFICATE: "Proof/Certificate",
      LANGUAGE_NAME: "Name of the Language",
      NAME_CERTIFICATE: "Name of the proof/Certificate",
      COMPANY_NAME: "Name of the company / institution",
      BRANCH: "Branch",
      DEPARTMENT_ACTIVITY: "Department or area of ​​activity",
      DURATION: "Duration (in Months)",
      ACTIVITY_DESCRIPTION:
        "Short description of the activity (e.g. research work, preparation of presentation documents)",
      ADD_INTERNSHIP: "Add Internship",
      DELETE_INTERNSHIP: "Delete Internship",
      VOCATIONAL_TRAINING: "Vocational Training",
      TYPE_TRAINING: "Type of vocational training",
      TRAINING_COMPANY: "Ausbildungsbetrieb",
      PRO_EXPERIENCE: "Professional Experience",
      PRO_EXPERIENCE_OUT_TRAINING:
        "Professional experience (outside vocational training)",
      PRO_TRAINING: "Professional Training",
      PART_ERROR: `This field cannot be remain empty or be selected as "NO"`,
      PART_ERROR_NORMAL: `This field cannot be remain empty`,
      PRO_ACT_DESC:
        "Brief description of the activity (e.g. customer advice, administrative work)",
      ADD_PRO_EXP: "Add professional experience",
      DELETE_PRO_EXP: "Delete professional experience",
      EXTERNAL_ACT_INTEREST: "Extracurricular interests and activities",
      EXTERNAL_ACT_INTEREST_DESC:
        "(e.g. positions in clubs, social and church services, hobbies, sports, etc.)",
      FIRST_SEC_MES:
        "In the first section of Mathematics, Statisctics and Economics you have so far entered {{credits}} credits of the minimum required 12 credits.",
      SECOND_SEC_MES:
        "In the second section of  Mathematics, Statisctics and Economics, you have so far entered {{credits}} credits of the minimum required 60 credits.",
      THIRD_SEC_MES:
        "In the third section of  Mathematics, Statisctics and Economics, you have so far entered {{credits}} credits of the minimum required 12 credits.",

      //SaveDataPopUp

      SAVE_DATA_HEADING:
        "Your data will now be stored temporarily until the application has been submitted",
      SAVE_DATA_DES: "The module achievements you entered are shown below:",
      SAVE_DATA_END:
        "After saving, you will be redirected to the last page of the application form.",
      UNI_TECH: "University / Technical College",
      UNI_APPLIED: "University of Applied Science",
      REQ_DES_1: "Query about completed modules in",
      REQ_DES_2: "Requirements",
      YES: "Yes",
      NO: "No",
      PASSWORD: "Password",
      REP_PASSWORD: "Repeat Password",
      COMPLETE_TRUTHFUL: "Complete and Truthful Information",
      PRIVACY: `
I am applying in accordance with the information provided above. I certify that I have provided the information in this application completely and truthfully. I am aware that I must show original documents upon request. I am aware that negligently or intentionally providing false information is an administrative offense and - if discovered after admission - will lead to the revocation of the admission, i.e., to exmatriculation.`,
      PRIVACY_TWO:
        "By submitting this form, you confirm that you have read and accept our privacy policy.",
      FURTHER_MANDATORY: "Further Mandatory Information",
      DEGREE_COMPLETE:
        "Have you already successfully completed a closely related master's degree program?",
      FAILED_DEGREE:
        "Have you already failed a closely related Master's degree program and lost your right to take the exam?",
      WHICH_COURSE: "Which course of study at which university?",
      INVALID_TOKEN: "Invalid Token",
      INTERNSHIP: "Internship",
      PRIORITY: "Priority (Number)",
      WITHDRAW: "Withdraw",
      APP_START: "Application Start",
      INVALID_TOKEN: "Invalid Token ",
      MANDTORY_FIELD: "are mandatory fields.",
      RESET_PASSWORD: "Reset Password",
      NEW_PASSWORD: "New Password",
      CONFIRM_PASSWORD: "Confirm Password",
      APP_END: "Application End",
      GENERAL_UNI: "General University Entrance Qualification'",
      SUBJECT_RELATED_UNI: "Subject-related University Entrance Qualification",
      UNI_OF_APPLIED: "University of Applied Sciences Entrance Qualification",
      SUBMIT_APPLICATION: "Submit Application",
      AT_LEAST: "at least",
      EXTEND_MINIMUM: "to the extent of a total of at least ",
      UPLOAD_DOC_DES_1: `Upload each of the required documents as a single PDF file.`,
      DOC_UPLOAD: "Upload Documents",
      COMPLETE_AND_TRUTHFUL: "Complete and truthful information",
      UPLOAD_DOC_DES_2: `If you have multiple individual files for any of the proofs, they must be converted to one PDF file in advance.`,
      CLOSELY_RELATED_MASTER: "Closely related master degree program",
      ACCOUNT_CREATION: "Account created successfully !",
      CORRECT_ERROR: "Please correct all errors before submitting.",
      SIGNUP_FAILED: "Signup failed !",
      RESET_EMAIL: "Reset email sent Successfully !",
      LOGIN_SUCCESS: "Login successful! Welcome back.",
      RESET_EMAIL_PLEASE: "Reset email failed, Please try again !",
      INVALID_EMAIL_PASSWORD: "Invalid email or password !",
      EMAIL_NOT_FOUND: "Email not found !",
      SERVER_ERROR: "Server unreachable. Please try again later.",
      ROLE_ERROR: "Login successful but role not recognized !",
      LOGIN_ERR_DETAILS: "Login Error Details",
      INVALID_TRY: "Invalid email or password ! Please try again.",
      LOGIN_FAILED: "Login failed. Please check your credentials.",
      CORRECT_EMAIL_PASS: "Email or password is incorrect. Please try again.",
      COMPLETE_FIELDS: "Please complete all required fields to proceed.",
      INTERNAL_SERVER_ERROR: "Internal server error. Please try again later",
      LOGIN_TRY_AGAIN: "Login failed. Please try again.",
      VALID_EMAIL: "Please enter a valid email address.",
      EMAIL_REQUIRE: "Email is required.",
      PASS_NOT_MATCH: "Passwords do not match.",
      FAILED_LOGOUT: "Failed to logout. Please try again !",
      FAILED_TO_START_APPLICATION:
        "Failed to start application. Please try again.",
      PASSWORD_REQUIRE: "Password is required.",
      PROFILE_UPDATED: "Profile updated successfully !",
      DATA_SAVED: "Data saved successfully !",
      APPLICATION_STARTED: "Application successfully started !",
      LOGOUT_SUCCESS: "Logged out successfully !",
      APPLICATION_DATA_ERROR: "Application data is missing. Please try again.",
      REQUIRED_FIELDS: "Please complete all required fields to proceed.",
      SUBMIT_FAILED: "Failed to submit application",
      FAILED_DOC_UPLOAD: "Failed to upload documents. Please try again.",
      FAILED_SUBMITION_TRY_AGAIN:
        "Failed to submit application. Please try again.",
      ENGLISH_PROFICIENCY_REQUIRED: "English proficiency is required",
      GERMAN_PROFICIENCY_REQUIRED: "German proficiency is required",
      DOC_UPLOAD_SUCCESS: "Documents uploaded successfully !",
      NO_FILE_SELECTED: "No files selected for upload !",
      COURSE_HEADER: "ONLINE APPLICATION FORM FOR THE MASTER'S PROGRAM IN",
      GERMAN_OR_ENGLISH_PROFICIENCY_REQUIRED:
        "German or English proficiency is required.",
      LOGOUT: "LOGOUT",
      HOW_MANY_CREDITS_NEEDED:
        "How many credits need to be obtained to complete your course?",
      MATRICULATION:
        "Matriculation number of the University of Göttingen (only if already available)",
      DOUBLE_DEGREE_APPLY:
        "Would you like to apply for the double degree program?",
      REQUIRED_FIELD: "This field is required",
      PRIVACY_POLICY: "You must agree to the privacy policy to continue.",
      SUCCESSFUL_COMPLETION:
        "Please answer the successful completion question.",
      WITH: "with",
      CONTINUE: "Continue",
      INTERNSHIPS_DESC:
        "Please list the three most important internships here:",
      INTERNSHIPS: "Internship",
      BACK: "Back",
      IN: "in",
      PREVIOUS_COMPLETED_MASTER:
        "Please enter details about your previous completed master's degree.",
      FAILED_EXAM: "Please answer the failed exam question.",
      FAILED_MASTER: "Please enter details about your failed master's program",
      DOUBLE_DEGREE_QUESTION: "Please answer the Double Degree question.",
      MALE: "Male",
      DOC_DELETE_SUCCESS: "Document deleted successfully !",
      FEMALE: "Female",
      DATA_SAVE_WARNING:
        "Are you sure about continuing to next page? \n\n\n After clicking save & continue you cannot change your application data. \n\n\n The only way to change the data would be to withdraw the application and apply again with new application data",
      PRIVACY_TWO:
        "By submitting this form, you confirm that you have read and accept our <a href='http://134.76.17.234/Datenschutzverordnung.pdf' target='_blank' style='color: blue; text-decoration: underline;'>privacy policy</a>.",
    },
  },

  de: {
    //Profilebearbeiten
    translation: {
      PRIORITY: "Priorität (Nummer)",
      CONTINUE: "Fortsetzen",
      CANCEL: "Abbrechen",
      DATA_SAVE_WARNING: "",
      FEMALE: "Weiblich",
      MALE: "Männlich",
      DOC_DELETE_SUCCESS: "Dokument erfolgreich gelöscht !",
      WITH: "mit",
      IN: "im",
      DATA_SAVE_WARNING: `Möchten Sie wirklich zur nächsten Seite gehen? \n\n\n Nach dem Klicken auf „Speichern & Fortsetzen können Sie Ihre Bewerbungsdaten nicht mehr ändern. \n \n\n Die einzige Möglichkeit, die Daten zu ändern, besteht darin, die Bewerbung zurückzuziehen und sich mit neuen Bewerbungsdaten erneut zu bewerben.`,
      FAILED_MASTER:
        "Bitte geben Sie Details zu Ihrem nicht bestandenen Masterstudiengang ein.",
      PREVIOUS_COMPLETED_MASTER:
        "Geben Sie bitte Angaben zu Ihrem bisherigen Master-Abschluss ein.",
      FAILED_EXAM: "Bitte beantworten Sie die nicht bestandene Prüfungsfrage.",
      HOW_MANY_CREDITS_NEEDED:
        "Wie viele Leistungspunkte müssen für den Abschluss Ihres Studienganges erworben werden?",
      COURSE_HEADER: "ONLINE-BEWERBUNGSFORMULAR FÜR DEN MASTERSTUDIENGANG",
      DOC_UPLOAD_SUCCESS: "Dokumente erfolgreich hochgeladen !",
      REQUIRED_FIELD: "Dieses Feld ist erforderlich",
      DOUBLE_DEGREE_QUESTION:
        "Bitte beantworten Sie die Frage zum Doppelabschluss.",
      PRIVACY_POLICY:
        "Um fortzufahren, müssen Sie der Datenschutzrichtlinie zustimmen.",
      SUCCESSFUL_COMPLETION:
        "Bitte beantworten Sie die Frage zum erfolgreichen Abschluss.",
      GERMAN_OR_ENGLISH_PROFICIENCY_REQUIRED:
        "Deutsch- oder Englischkenntnisse sind erforderlich.",
      ENGLISH_PROFICIENCY_REQUIRED: "Englischkenntnisse sind erforderlich.",
      GERMAN_PROFICIENCY_REQUIRED: "Deutschkenntnisse sind erforderlich.",
      NO_FILE_SELECTED: "Keine Dateien zum Hochladen ausgewählt !",
      FAILED_DOC_UPLOAD:
        "Das Hochladen der Dokumente ist fehlgeschlagen. Bitte versuchen Sie es erneut.",
      FAILED_SUBMITION_TRY_AGAIN:
        "Die Bewerbung konnte nicht übermittelt werden. Bitte versuchen Sie es erneut.",
      SUBMIT_FAILED: "Bewerbung konnte nicht übermittelt werden",
      DATA_SAVED: "Daten erfolgreich gespeichert !",
      REQUIRED_FIELDS:
        "Bitte füllen Sie alle erforderlichen Felder aus, um fortzufahren.",
      LOGOUT_SUCCESS: "Erfolgreich abgemeldet !",
      APPLICATION_STARTED: "Bewerbung erfolgreich gestartet !",
      FAILED_LOGOUT:
        "Abmeldung fehlgeschlagen. Bitte versuchen Sie es erneut !",
      APPLICATION_DATA_ERROR:
        "Anwendungsdaten fehlen. Bitte versuchen Sie es erneut.",
      FAILED_TO_START_APPLICATION:
        "Die Anwendung konnte nicht gestartet werden. Bitte versuchen Sie es erneut.",
      PROFILE_UPDATED: "Profil erfolgreich aktualisiert !",
      PASS_NOT_MATCH: "Passwörter stimmen nicht überein.",
      PASSWORD_REQUIRE: "Passwort erforderlich ist.",
      VALID_EMAIL: "Bitte geben Sie eine gültige E-Mail-Adresse ein.",
      EMAIL_REQUIRE: "E-Mail ist erforderlich.",
      LOGIN_TRY_AGAIN:
        "Anmeldung fehlgeschlagen. Bitte versuchen Sie es erneut.",
      INTERNAL_SERVER_ERROR:
        "Interner Serverfehler. Bitte versuchen Sie es später erneut",
      LOGIN_FAILED:
        "Anmeldung fehlgeschlagen. Bitte überprüfen Sie Ihre Zugangsdaten.",
      CORRECT_EMAIL_PASS:
        "E-Mail oder Passwort falsch. Bitte versuchen Sie es erneut.",
      SERVER_ERROR:
        "Server nicht erreichbar. Bitte versuchen Sie es später erneut.",
      LOGIN_ERR_DETAILS: "Details zum Anmeldefehler",
      ROLE_ERROR: "Anmeldung erfolgreich, aber Rolle nicht erkannt !",
      PLEASE_UPLOAD_MANDATORY_DOCS:
        "Bitte laden Sie die erforderlichen Dokumente vor dem Absenden der Bewerbung hoch.",
      INVALID_TRY:
        "Ungültige E-Mail oder ungültiges Passwort ! Bitte versuchen Sie es erneut.",
      INVALID_EMAIL_PASSWORD: "Ungültige E-Mail oder ungültiges Passwort !",
      COMPLETE_FIELDS:
        "Bitte füllen Sie alle erforderlichen Felder aus, um fortzufahren.",
      LOGIN_SUCCESS: "Die Anmeldung war erfolgreich! Willkommen zurück.",
      EMAIL_NOT_FOUND: "E-Mail nicht gefunden !",
      RESET_EMAIL: `E-Mail zurücksetzen – erfolgreich gesendet !`,
      RESET_EMAIL_PLEASE:
        "Das Zurücksetzen der E-Mail ist fehlgeschlagen. Bitte versuchen Sie es erneut !",
      SIGNUP_FAILED: "Anmeldung fehlgeschlagen !",
      CORRECT_ERROR: "Bitte korrigieren Sie alle Fehler vor dem Absenden.",
      ACCOUNT_CREATION: "Konto erfolgreich erstellt !",
      DOC_UPLOAD: "Dokumente Hochladen",
      COMPLETE_AND_TRUTHFUL: "Vollständige und wahrheitsgemäße Angabe",
      AT_LEAST: "mindestens",
      OTHER: "Sonstige",
      MATRICULATION:
        "Matrikelnummer der Universität Göttingen (nur, sofern bereits vorhanden)",
      EXTEND_MINIMUM: "im Umfang von insgesamt mindestens",
      UPLOAD_DOC_DES_1: `Laden Sie die benötigten Dokumente jeweils als einzelnes PDF-Datei hoch.`,
      UPLOAD_DOC_DES_2: `Sollten Sie mehrere einzelne Dateien für einen der Nachweise haben, müssen diese vorab ein eine PDF-Datei konvertiert werden.`,
      INVALID_TOKEN: "Ungültiges Token ",
      SUBMIT_APPLICATION: "Bewerbung Einreichen",
      RESET_PASSWORD: "Passwort Zurücksetzen",
      CONFIRM_PASSWORD: "Passwort Bestätigen",
      APP_START: "Bewerbungsstart",
      NEW_PASSWORD: "Neues Passwort",
      APP_END: "Bewerbungsende",
      WITHDRAW: "Zurückziehen",
      COMPLETE_TRUTHFUL: "Vollständige und wahrheitsgemäße Angabe",
      DOUBLE_DEGREE_APPLY:
        "Möchten Sie sich für das Double Degree Programm bewerben?",

      CLOSELY_RELATED_MASTER: "eng verwandter Master-Studiengang",
      DEGREE_COMPLETE:
        "Haben Sie bereits einen fachlich eng verwandten Master-Studiengang erfolgreich beendet?",
      FAILED_DEGREE:
        "Sind Sie bereits durch einen fachlich eng verwandten Master-Studiengang endgültig durchgefallen und haben ihren Prüfungsanspruch verloren?",
      FURTHER_MANDATORY: "Weitere Pflichtangaben",
      WHICH_COURSE: "Welchen Studiengang an welcher Hochschule?",
      PRIVACY:
        "Ich bewerbe mich nach Maßgabe meiner vorstehenden Angaben. Ich versichere, dass ich die Angaben in dieser Bewerbung vollständig und wahrheitsgemäß gemacht habe. Mir ist bewusst, dass ich Originaldokumente auf Nachfrage vorzeigen muss. Mir ist bekannt, dass fahrlässig oder vorsätzlich falsche Angaben ordnungswidrig sind und - bei Feststellung nach der Zulassung - zum Widerruf der Zulassung führen, d. h. zur Exmatrikulation.",
      PRIVACY_TWO:
        "Mit dem Absenden dieses Formulars bestätigen Sie, dass Sie unsere <a href='http://134.76.17.234/Datenschutzverordnung.pdf' target='_blank' style='color: blue; text-decoration: underline;'>Datenschutzerklärung</a> gelesen haben und akzeptieren.",

      CREATE_ACCOUNT: "ACCOUNT ERSTELLEN",
      FORGET_PASSWORD: "PASSWORD VERGESSEN",
      ALREADY_ACCOUNT: "HAST DU BEREITS EINEN ACCOUNT",
      RECOVER_PASSWORD: "PASSWORT WIEDERHERSTELLEN",
      PASSWORD: "Passwort",
      REP_PASSWORD: "Passwort Wiederholen",
      PASS_DES: `Sie können sich eine E-Mail mit Informationen zum Zurücksetzen des Passwortes zusenden lassen`,
      SEND_REQUEST: "ANFRAGE SENDEN",
      BACK_TO_LOGIN: "ZURÜCK ZUM LOGIN",
      PART_ERROR: `Dieses Feld kann nicht leer bleiben oder als „NEIN“ ausgewählt werden.`,
      PART_ERROR_NORMAL: `Dieses Feld kann nicht leer werden.`,
      PROFILE_INFO_HEAD: "Daten zum Bewerbungsprofil",
      PROFILE_INFO: `Die Angaben zu Ihrer Person, Ihrem Abschluss und Ihrer Hochschulzugangsberechtigung bilden die Basisdaten Ihrer Bewerbung und werden für weitere Bewerbungen gespeichert. Die Profildaten können auf der Homepage über den Button "Profildaten löschen" gelöscht werden.`,
      "DELETE PROFILE": "Profil löschen",
      "EDIT PROFILE": "Profil bearbeiten",
      LOGOUT: "ABMELDEN",
      MASTER_PROGRAM_NAME: "Masterstudiengang",
      TERM: "Semester",
      APPLICATION: "Bewerbung",
      STATUS_OF_APPLICATION: "Status der Bewerbung",
      APPLY: "Bewerben",
      FINANCE_ACCOUNTING_AND_TAXES: "Finanzen, Rechnungswesen und Steuern",
      LASTNAME: "Name lt. Personalausweis oder Reisepass",
      FIRSTNAME: "Vorname lt. Personalausweis oder Reisepass",
      GENDER: "Geschlecht",
      BIRTHDATE: "Geburtsdatum",
      BIRTHCOUNTRY: "Geburtsland",
      BIRTHPLACE: "Geburtsort",
      CITIZENSHIP: "Land der Staatsangehörigkeit",
      STREET_AND_HOUSENUMBER: "Straße und Hausnummer",
      ADDRESS: "Zusatz (c/o, Zimmer, App. usw.)",
      PINCODE: "Postleitzahl",
      PLACE: "Ort",
      PHONE_NUMBER: "Telefon -/ Handynummer",
      MATH_ECO_STAT: "Mathematik und  Ökonomen und Statistik",
      MASTER_STUDY: "Master-Studiengang",
      STATUS: "Status der Bewerbung",
      PERSONAL_DATA: "Angaben zur Person",
      DEGREE_SEC_HEADING: "Studienabschluss, mit dem Sie sich bewerben",
      TYPE_DEGREE: "Art des Abschlusses",
      NAME_DEGREE: "Name des Studiengangs",
      NAME_UNI: "Name der Hochschule",
      TYPE_UNI: "Art der Hochschule",
      PLACE_UNI: "Ort der Hochschule",
      COUNTRY_UNI: "Land der Hochschule",
      GRADE_INSTRUCTION:
        "(Falls noch nicht alle Leistungen erbracht sind, geben Sie bitte die aus den bislang erreichten Prüfungsleistungen ermittelte Durchschnittsnote an)",
      GRADING: "Notensystem",
      NUMERIC: "Numerische Skala",
      ALPHABRIC: "Alphabetische Skala",
      GERMAN: "Deutsch",
      ENGLISH: "Englisch",
      BACK: "Zurück",
      GRADE_DESC:
        'Bitte folgendes Feld ausfüllen, wenn die Note nach dem <strong>"deutschen" Notensystem</strong>  mit der Note 1,0 als beste Note und 4,0 als schlechteste Note zum Bestehen vergeben wurde',
      FINAL_GRADE: "Eigene Note",
      HIGH_SCORE: "Bestmögliche Note",
      LOW_SCORE: "Note, die mind. zum Bestehen notwendig ist",
      GRADE_DESC_NUM:
        "Bitte folgende Felder ausfüllen bei Abschlüssen <strong> mit anderer numerischer (z.B. 0-100) Skala:</strong>",
      GRADE_DESC_ALPHA:
        "Bitte folgende Felder ausfüllen bei Abschlüssen  <strong> mit einer nicht numerischen (z.B. A-Z) Skala: </strong>",
      PROGRESS_STUDY: "Studienverlauf",
      COURSE_COMPLETION:
        "Haben Sie bereits alle Leistungen erbracht, die für Ihren angestrebten Studienabschluss erforderlich sind?",
      HOW_MANY_CREDIT:
        "Wie viele ECTS-Anrechnungspunkte (Credits) haben Sie bereits erworben? (Hinweis: mindestens 150 Credits müssen bereits erreicht sein)",
      BACHELOR_COMPLETION: "Haben Sie ihre Bachelorarbeit bereits bestanden?",
      OTHER_QUALIFICATION: "Liegen noch weitere Studienabschlüsse vor?",
      WHICH: "Welche?",
      SECONDARY_SCHOOL_CERTIFICATE: "Hochschulzugangsberechtigung (HZB)",
      COUNTRY_CERTIFICATE: "In welchem Land haben Sie ihre HZB erworben?",
      TYPE_CERTIFICATE: "Art der HZB",
      DATE_OF_AWARD: "Datum des Erwerbs der HZB (Jahr)",
      SCHOOL_NAME: "Name der Schule",
      ACQUISITION_PLACE: "Ort des Erwerbs der HZB",
      EDUCATION_DURATION: "Dauer der schulischen Ausbildung (in Jahren)",
      SAVE: "Speichern",
      REQ_DES_1: "Abfrage zu absolvierten Modulen in",
      REQ_DES_2: "Voraussetzungen",
      YES: "Ja",
      NO: "Nein",
      GENERAL_UNI: "Allgemeine Hochschulreife",
      SUBJECT_RELATED_UNI: "Fachgebundene Hochschulreife",
      UNI_OF_APPLIED: "Fachhochschulreife",

      //FinTaxAcc

      FINTAXACC_HEADING:
        "Kenntnisse für den Masterstudiengang in Finanzen, Rechnungswesen und Steuern",
      FTA_SEC_1:
        "Abfrage zu absolvierten Modulen in Mathematik, Statistik oder Ökonometrie (Voraussetzungen)",
      FTA_SEC_1_DES:
        'Bitte geben Sie an, ob Sie die nach § 2 der Ordnung über die Zugangsvoraussetzungen und über die Zulassung für den Master-Studiengang "Finanzen, Rechnungswesen und Steuern" erforderlichen Leistungen im entsprechenden Umfang bereits erfolgreich absolviert haben:',

      MODULE_TITEL: "Modultitel",
      UNI_NAME: "Name der Universität	",
      CREDITS: "Credits",
      ADD_STUDY_DEGREE: "Study Degree hinzufügen",
      DELETE_STUDY_DEGREE: "Study Degree Löschen",
      ADD_MODULE: "Module hinzufügen",
      DELETE_MODULE: "Module Löschen",
      MODULE_NAME: "Modulname",
      MANDTORY_FIELD: "sind Pflichtfelder.",
      NO_OF_CREDITS: "Anzahl an Credits",
      FTA_SEC_2:
        "Abfrage zu absolvierten Modulen in Betriebswirtschaftslehre und Volkswirtschaftslehre (Voraussetzungen)",
      FTA_SEC_2_DES:
        'Bitte geben Sie an, ob Sie die nach § 2 der Ordnung über die Zugangsvoraussetzungen und über die Zulassung für den Master-Studiengang "Finanzen, Rechnungswesen und Steuern" erforderlichen Leistungen im entsprechenden Umfang bereits erfolgreich absolviert haben:',
      FTA_SEC_3:
        "Abfrage zu absolvierten Modulen in EInhornforschung (Voraussetzungen)",
      CONTINUE_SAVE: "Speichern & Fortsetzen",
      FIRST_SEC_FTA:
        "Im 1. Abschnitt Mathematik, Statistik oder Ökonometrie  haben Sie bislang {{credits}} Credits von den mind. geforderten 12 Credits eingetragen.",
      SECOND_SEC_FTA:
        "Im 2. Abschnitt Mathematik, Statistik oder Ökonometrie   haben Sie bislang {{credits}} Credits von den mind. geforderten 60 Credits eingetragen.",
      THIRD_SEC_FTA:
        "Im 3. Abschnitt Mathematik, Statistik oder Ökonometrie   haben Sie bislang {{credits}} Credits von den mind. geforderten 12 Credits eingetragen.",

      //MathEcoStat
      STUDY_ABROAD: "Auslandsstudium",
      STUDY_ABROAD_DES:
        "Studium in einem anderen Land, als in 3. für den Studienabschluss angegeben:",
      DURATION_IN_MONTHS: "Dauer des Auslandsstudiums in Monaten",
      FACULTY: "Fakultät/Institut",
      CITY: "Ort",
      COUNTRY: "Land",
      STUDY_ABROAD_TYPE: "Art des Auslandsstudiums",
      ADD_STUDY_ABROAD: "Auslandsstudium Hinzufügen",
      LANGUAGE_KNOWN: "Sprachkenntnisse",
      GERMAN_LEVEL: "Deutsch (Level / Nachweis)",
      ENGLISH_LEVEL: "Englisch (Level / Nachweis)",
      ADDITIONAL_LANG_SKILLS: "Weitere Sprachkenntnisse",
      LANGUAGE: "Sprache",
      LANGUAGE_LEVEL: "Sprachniveau",
      PROOF_CERTIFICATE: "Nachweis/Zertifikat",
      LANGUAGE_NAME: "Name der Sprache",
      ADD_LANGUAGE: "Sprachkenntnis hinzufüngen",
      DELETE_LANGUAGE: "löschen",
      PLEASE_SELECT: "Bitte auswählen",
      NAME_CERTIFICATE: "Name des Nachweises/Zertifikat",
      DELETE_STUDY_ABROAD: "Löschen Auslandsstudium Hinzufügen",
      INTERNSHIPS: "Praktika",
      INTERNSHIPS_DESC:
        "Bitte an dieser Stelle die drei wichtigsten Praktika angeben:",
      INTERNSHIP: "Praktikum",
      COMPANY_NAME: "Name des Unternehmens/der Institution",
      BRANCH: "Branche",
      DEPARTMENT_ACTIVITY: "Abteilung bzw. Tätigkeitsbereich",
      DURATION: "Dauer (in Monaten)",
      ACTIVITY_DESCRIPTION:
        "Kurzbeschreibung der Tätigkeit (z.B. Recherchearbeit, Vorbereitung von Präsentationsunterlagen)",
      ADD_INTERNSHIP: "Praktikum hinzufüngen",
      DELETE_INTERNSHIP: "Praktikum löschen",
      VOCATIONAL_TRAINING: "Berufliche Ausbildung",
      TYPE_TRAINING: "Art der beruflichen Ausbildung",
      TRAINING_COMPANY: "Ausbildungsbetrieb",
      PRO_EXPERIENCE: "Berufserfahrungen",
      PRO_EXPERIENCE_OUT_TRAINING:
        "Berufserfahrungen (außerhalb der beruflichen Ausbildung)",
      PRO_TRAINING: "Berufliche Ausbildung",
      PRO_ACT_DESC:
        "Kurzbeschreibung der Tätigkeit (z. B. Kundenberatung, Verwaltungstätigkeit)",
      ADD_PRO_EXP: "Berufser Erfahrung Hinzufügen",
      DELETE_PRO_EXP: "Berufser Erfahrung löschen",
      EXTERNAL_ACT_INTEREST: "Außerfachliche Interessen und Aktivitäten",
      EXTERNAL_ACT_INTEREST_DESC:
        "(z.B. Ämter in Vereinen, soziale und kirchliche Dienste, Hobbys, Sportarten usw.)",
      FIRST_SEC_MES:
        "Im 1. Abschnitt Mathematik, Statistik oder Ökonometrie  haben Sie bislang {{credits}} Credits von den mind. geforderten 12 Credits eingetragen.",
      SECOND_SEC_MES:
        "Im 2. Abschnitt Mathematik, Statistik oder Ökonometrie   haben Sie bislang {{credits}} Credits von den mind. geforderten 60 Credits eingetragen.",
      THIRD_SEC_MES:
        "Im 3. Abschnitt Mathematik, Statistik oder Ökonometrie   haben Sie bislang {{credits}} Credits von den mind. geforderten 12 Credits eingetragen.",

      //SaveDataPopUp

      SAVE_DATA_HEADING:
        "Ihre Daten werden nun temporär gespeichert bis die Bewerbung verbindlich abgeschickt wurde.",
      SAVE_DATA_DES:
        "Im Folgenden sind ihre eingegeben Modulleistungen aufgezeigt:",
      SAVE_DATA_END:
        "Nach dem Speichern werden Sie auf die letzte Seite des Bewerbungsformulares weitergeleitet.",
      UNI_TECH:
        "Wissenschaftliche Hochschule (Technische Universität / Hochschule) ",
      UNI_APPLIED: "Fachhochschule (University of Applied Sciences)",
    },
  },
};

i18n
  .use(LanguageDetector) // Detect user language
  .use(initReactI18next) // Passes i18n down to react-i18next
  .init({
    resources,
    lng: "de",
    fallbackLng: "de", // Use English if the detected language is not available
    interpolation: {
      escapeValue: false, // React already does escaping
    },
    react: {
      useSuspense: false, // This is important to prevent the toggle error
    },
  });

export default i18n;
