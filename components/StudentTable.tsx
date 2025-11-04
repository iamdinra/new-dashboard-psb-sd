
import React from 'react';
import { Student } from '../types';
import StudentTableRow from './StudentTableRow';

interface StudentTableProps {
  students: Student[];
  onUpdate: (student: Student) => void;
  onViewFile: (fileUrl: string | null) => void;
  onShowReport: (student: Student) => void;
}

const StudentTable: React.FC<StudentTableProps> = ({ students, onUpdate, onViewFile, onShowReport }) => {
  const tableHeaders = [
    { name: 'Nama Siswa', sticky: true, position: 'left-0', minWidth: 'min-w-64' },
    { name: 'Dokumen', minWidth: 'min-w-48' },
    { name: 'Tgl Beli Formulir' },
    { name: 'Observasi' },
    { name: 'Sit In' },
    { name: 'Interview' },
    { name: 'Seragam' },
    { name: 'Asesmen Lanjutan' },
    { name: 'Biaya' },
    { name: 'Surat Penerimaan' },
    { name: 'Pembayaran' },
    { name: 'Aksi', minWidth: 'min-w-36' }
  ];

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm text-left text-slate-500 dark:text-slate-400">
        <thead className="text-xs text-slate-700 uppercase bg-slate-50 dark:bg-slate-700 dark:text-slate-300">
          <tr>
            {tableHeaders.map(header => (
              <th 
                key={header.name} 
                scope="col" 
                className={`
                  px-6 py-3 whitespace-nowrap 
                  ${header.sticky ? 'sticky z-10 bg-slate-50 dark:bg-slate-700 border-r dark:border-slate-600' : ''}
                  ${header.position || ''}
                  ${header.minWidth || ''}
                `}
              >
                {header.name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {students.length === 0 ? (
            <tr>
              <td colSpan={tableHeaders.length} className="text-center py-16 px-6">
                <div className="text-slate-500 dark:text-slate-400">
                  <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-12 w-12 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                  <h3 className="mt-2 text-lg font-semibold">Siswa tidak ditemukan</h3>
                  <p className="mt-1 text-sm">Coba ubah filter atau kata kunci pencarian Anda.</p>
                </div>
              </td>
            </tr>
          ) : (
            students.map((student) => (
              <StudentTableRow 
                key={student.id} 
                student={student} 
                onUpdate={onUpdate} 
                onViewFile={onViewFile}
                onShowReport={onShowReport}
              />
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default StudentTable;
