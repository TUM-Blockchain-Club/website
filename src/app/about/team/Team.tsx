"use client";

// Add these to the top of your file
import React, { useState, useMemo } from 'react';
import { MemberCard } from '@/components/member_card/MemberCard';
import { PublicMember, PublicDepartment } from '@/service/memberStrapi';

export interface OurTeamProps {
  members: PublicMember[];
  departments: PublicDepartment[];
}

export const OurTeam = ({ members }: OurTeamProps) => {
  const [selectedDepartment, setSelectedDepartment] = useState('');

  // Extract all departments
  const allDepartments: string[] = useMemo(() => {
    const deps: Set<string> = new Set();
    members.forEach(member =>
      member.departments.forEach(dep => deps.add(dep.name))
    );
    return Array.from(deps).sort();
  }, [members]);

  const filteredMembers = useMemo(() => {
    // President, then Vice President, then the rest of the board.
    const boardRank = (member: PublicMember) =>
      member.title === 'President' ? 0 : member.title === 'Vice President' ? 1 : member.is_board ? 2 : 3;

    // fetchMembers already limits the list to publicly visible statuses.
    return members.filter(member =>
      !selectedDepartment || member.departments.some(dep => dep.name === selectedDepartment)
    ).sort((a, b) => {
      if (boardRank(a) !== boardRank(b)) return boardRank(a) - boardRank(b);

      const statusOrder: Record<string, number> = {
        advisor: 1,
        core: 2,
        trainees: 2,
        honorary: 3,
        supporting: 3,
        alumni: 4,
        passive: 5
      };

      const statusA = a.membership_status ? (statusOrder[a.membership_status] ?? 99) : 99;
      const statusB = b.membership_status ? (statusOrder[b.membership_status] ?? 99) : 99;

      if (statusA !== statusB) {
          return statusA - statusB;
      }

      // Within a group, members with a photo come first. Ties keep Strapi's name order.
      return Number(!a.profile_picture) - Number(!b.profile_picture);
    });
  }, [selectedDepartment, members]);

  return (
    <div className="flex flex-col gap-6 justify-center items-center text-foreground">
      <div className="flex flex-col gap-2 w-full justify-center items-center">
        <h3 className="text-accent text-center uppercase font-heading font-bold tracking-widest">
          Creating Together
        </h3>
        <h1 className="text-3xl text-center lg:text-5xl font-heading font-bold leading-tight">
          Meet the Team
        </h1>
      </div>

      {/* FILTERS */}
      <div className="flex flex-col lg:flex-row items-center justify-between gap-4">

        <div className="flex flex-wrap justify-center gap-2">
          <button
            onClick={() => setSelectedDepartment('')}
            className={`px-4 py-2 rounded-full text-sm font-medium border transition-all ${
              selectedDepartment === ''
                ? 'bg-accent text-white shadow-md'
                : 'border-gray-600 text-gray-300 hover:bg-zinc-700'
            }`}
          >
            All
          </button>
          {allDepartments.map((dep: string, i: number) => (
            <button
              key={i}
              onClick={() => setSelectedDepartment(dep)}
              className={`px-4 py-2 rounded-full text-sm font-medium border transition-all ${
                selectedDepartment === dep
                  ? 'bg-accent text-white shadow-md'
                  : 'border-gray-600 text-gray-300 hover:bg-zinc-700'
              }`}
            >
              {dep}
            </button>
          ))}
        </div>
      </div>

      {/* TEAM GRID */}
      <div className="flex flex-wrap justify-center gap-4 w-full">
        {filteredMembers.map(member => (
          <MemberCard key={member.id} member={member} />
        ))}
      </div>
    </div>
  );
};

export default OurTeam;
