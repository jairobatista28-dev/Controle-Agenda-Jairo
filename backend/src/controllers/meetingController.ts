import { Request, Response } from 'express';
import { Meeting, User } from '../models';
import { Op } from 'sequelize';

const getDayOfWeek = (date: Date): string => {
  const days = [
    'Domingo',
    'Segunda-feira',
    'Terça-feira',
    'Quarta-feira',
    'Quinta-feira',
    'Sexta-feira',
    'Sábado',
  ];
  return days[date.getDay()];
};

export const createMeeting = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const {
      date,
      course,
      institution,
      city,
      time,
      type,
      status,
      observations,
    } = req.body;

    if (
      !date ||
      !course ||
      !institution ||
      !city ||
      !time ||
      !type ||
      !req.userId
    ) {
      res.status(400).json({ error: 'Dados obrigatórios faltando' });
      return;
    }

    const dateObj = new Date(date);
    const dayOfWeek = getDayOfWeek(dateObj);

    const meeting = await Meeting.create({
      date,
      dayOfWeek,
      course,
      institution,
      city,
      responsibleId: req.userId,
      time,
      type,
      status: status || 'Agendada',
      observations,
    });

    const meetingWithUser = await Meeting.findByPk(meeting.id, {
      include: { model: User, as: 'responsible' },
    });

    res.status(201).json({
      message: 'Reunião criada com sucesso',
      meeting: meetingWithUser,
    });
  } catch (error) {
    res.status(500).json({ error: 'Erro ao criar reunião' });
  }
};

export const getMeetings = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { institution, course, city, type, status, startDate, endDate } =
      req.query;

    const where: any = {};

    if (institution) where.institution = { [Op.like]: `%${institution}%` };
    if (course) where.course = { [Op.like]: `%${course}%` };
    if (city) where.city = { [Op.like]: `%${city}%` };
    if (type) where.type = type;
    if (status) where.status = status;

    if (startDate && endDate) {
      where.date = {
        [Op.between]: [startDate, endDate],
      };
    }

    const meetings = await Meeting.findAll({
      where,
      include: { model: User, as: 'responsible' },
      order: [['date', 'ASC']],
    });

    res.json(meetings);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao buscar reuniões' });
  }
};

export const getMeetingById = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { id } = req.params;

    const meeting = await Meeting.findByPk(id, {
      include: { model: User, as: 'responsible' },
    });

    if (!meeting) {
      res.status(404).json({ error: 'Reunião não encontrada' });
      return;
    }

    res.json(meeting);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao buscar reunião' });
  }
};

export const updateMeeting = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { id } = req.params;
    const { date, course, institution, city, time, type, status, observations } =
      req.body;

    const meeting = await Meeting.findByPk(id);

    if (!meeting) {
      res.status(404).json({ error: 'Reunião não encontrada' });
      return;
    }

    if (date) {
      const dateObj = new Date(date);
      meeting.dayOfWeek = getDayOfWeek(dateObj);
      meeting.date = date;
    }

    if (course) meeting.course = course;
    if (institution) meeting.institution = institution;
    if (city) meeting.city = city;
    if (time) meeting.time = time;
    if (type) meeting.type = type;
    if (status) meeting.status = status;
    if (observations) meeting.observations = observations;

    await meeting.save();

    const updatedMeeting = await Meeting.findByPk(id, {
      include: { model: User, as: 'responsible' },
    });

    res.json({
      message: 'Reunião atualizada com sucesso',
      meeting: updatedMeeting,
    });
  } catch (error) {
    res.status(500).json({ error: 'Erro ao atualizar reunião' });
  }
};

export const deleteMeeting = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { id } = req.params;

    const meeting = await Meeting.findByPk(id);

    if (!meeting) {
      res.status(404).json({ error: 'Reunião não encontrada' });
      return;
    }

    await meeting.destroy();

    res.json({ message: 'Reunião deletada com sucesso' });
  } catch (error) {
    res.status(500).json({ error: 'Erro ao deletar reunião' });
  }
};

export const getWeeklyView = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { startDate } = req.query;

    if (!startDate) {
      res.status(400).json({ error: 'startDate é obrigatório' });
      return;
    }

    const start = new Date(startDate as string);
    const end = new Date(start);
    end.setDate(end.getDate() + 6);

    const meetings = await Meeting.findAll({
      where: {
        date: {
          [Op.between]: [start, end],
        },
      },
      include: { model: User, as: 'responsible' },
      order: [['date', 'ASC']],
    });

    const groupedByDay = {
      'Segunda-feira': [],
      'Terça-feira': [],
      'Quarta-feira': [],
      'Quinta-feira': [],
      'Sexta-feira': [],
    };

    meetings.forEach((meeting: any) => {
      if (groupedByDay[meeting.dayOfWeek]) {
        groupedByDay[meeting.dayOfWeek].push(meeting);
      }
    });

    res.json(groupedByDay);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao buscar agenda semanal' });
  }
};
