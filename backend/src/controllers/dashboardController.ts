import { Request, Response } from 'express';
import { Meeting, User } from '../models';
import { Op, sequelize } from 'sequelize';

export const getDashboardMetrics = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { startDate, endDate } = req.query;

    const where: any = {};
    if (startDate && endDate) {
      where.date = {
        [Op.between]: [startDate, endDate],
      };
    }

    const meetings = await Meeting.findAll({ where });

    const metrics = {
      totalMeetings: meetings.length,
      completedMeetings: meetings.filter((m) => m.status === 'Realizada')
        .length,
      scheduledMeetings: meetings.filter((m) => m.status === 'Agendada').length,
      cancelledMeetings: meetings.filter((m) => m.status === 'Cancelada')
        .length,
      uniqueInstitutions: new Set(meetings.map((m) => m.institution)).size,
      uniqueCourses: new Set(meetings.map((m) => m.course)).size,
      inPersonMeetings: meetings.filter((m) => m.type === 'Presencial').length,
      onlineMeetings: meetings.filter((m) => m.type === 'Online').length,
      hybridMeetings: meetings.filter((m) => m.type === 'Híbrida').length,
    };

    res.json(metrics);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao buscar métricas do dashboard' });
  }
};

export const getMeetingsByDay = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { startDate, endDate } = req.query;

    const where: any = {};
    if (startDate && endDate) {
      where.date = {
        [Op.between]: [startDate, endDate],
      };
    }

    const meetings = await Meeting.findAll({ where });

    const groupedByDay: Record<string, number> = {
      'Segunda-feira': 0,
      'Terça-feira': 0,
      'Quarta-feira': 0,
      'Quinta-feira': 0,
      'Sexta-feira': 0,
    };

    meetings.forEach((meeting) => {
      if (groupedByDay[meeting.dayOfWeek] !== undefined) {
        groupedByDay[meeting.dayOfWeek]++;
      }
    });

    res.json(groupedByDay);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao buscar reuniões por dia' });
  }
};

export const getMeetingsByType = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { startDate, endDate } = req.query;

    const where: any = {};
    if (startDate && endDate) {
      where.date = {
        [Op.between]: [startDate, endDate],
      };
    }

    const meetings = await Meeting.findAll({ where });

    const types = {
      Presencial: meetings.filter((m) => m.type === 'Presencial').length,
      Online: meetings.filter((m) => m.type === 'Online').length,
      Híbrida: meetings.filter((m) => m.type === 'Híbrida').length,
    };

    res.json(types);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao buscar reuniões por tipo' });
  }
};

export const getTopInstitutions = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { startDate, endDate } = req.query;

    const where: any = {};
    if (startDate && endDate) {
      where.date = {
        [Op.between]: [startDate, endDate],
      };
    }

    const meetings = await Meeting.findAll({ where });

    const institutionMap: Record<string, number> = {};
    meetings.forEach((meeting) => {
      institutionMap[meeting.institution] =
        (institutionMap[meeting.institution] || 0) + 1;
    });

    const topInstitutions = Object.entries(institutionMap)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 10)
      .map(([institution, count]) => ({
        institution,
        count,
      }));

    res.json(topInstitutions);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao buscar instituições' });
  }
};

export const getTopCourses = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { startDate, endDate } = req.query;

    const where: any = {};
    if (startDate && endDate) {
      where.date = {
        [Op.between]: [startDate, endDate],
      };
    }

    const meetings = await Meeting.findAll({ where });

    const courseMap: Record<string, number> = {};
    meetings.forEach((meeting) => {
      courseMap[meeting.course] = (courseMap[meeting.course] || 0) + 1;
    });

    const topCourses = Object.entries(courseMap)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 10)
      .map(([course, count]) => ({
        course,
        count,
      }));

    res.json(topCourses);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao buscar cursos' });
  }
};
